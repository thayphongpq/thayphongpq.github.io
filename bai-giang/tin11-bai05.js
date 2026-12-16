/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 5. Kết nối máy tính với các thiết bị số · 2 tiết (90 phút)
   Nguồn: SGK Tin học 11 KNTT tr.27–31 (qua trang tóm tắt tin-hoc/tin11-bai05.html, các bước đã cập nhật theo Windows 11).
   Chưa đối chiếu với tệp PowerPoint Bài 5 (không tìm thấy trên Drive). Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: số tiết (soạn 2 tiết); slide 3 chưa ghi mã năng lực số và AI theo PPCT, chỉ mô tả việc làm;
   slide 16 (hỏi trợ lí AI cách kết nối rồi đối chiếu tài liệu hãng) là mở rộng ngoài SGK.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai05/. */
window.BAI_GIANG = {
  ma: "tin11-bai05",
  tieuDe: { vi: "Bài 5. Kết nối máy tính với các thiết bị số", en: "Lesson 5. Connecting a computer to digital devices" },
  tomTat: "../tin-hoc/tin11-bai05.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Máy tính Windows 11, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "A Windows 11 computer, TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Cáp USB, cáp HDMI, cáp VGA (nếu có); một loa hoặc tai nghe bluetooth; một chuột rời.", en: "A USB cable, an HDMI cable, a VGA cable (if available); a Bluetooth speaker or headphones; a separate mouse." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 5 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 5 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Điện thoại thông minh và cáp sạc (nếu nhà trường cho phép mang).", en: "A smartphone and its charging cable (if the school allows)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 5 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên tiếng Anh trên giao diện Windows (Settings, Bluetooth & devices, Add device). Lớp khá: Mức 3 – nhóm đọc và giải thích bằng tiếng Anh thông số một màn hình hoặc máy in thật. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 5 in English. New classes: Level 1 – only the word list and the English names on the Windows screens (Settings, Bluetooth & devices, Add device). Stronger classes: Level 3 – groups read and explain the specifications of a real monitor or printer in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 5 (SGK có sẵn các từ tiếng Anh dpi, pointing device, plug & play, pairing, Mass Storage) và giao diện Windows 11; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "peripheral device", am: "/pəˈrɪfərəl dɪˈvaɪs/", nghia: "thiết bị ngoại vi", cau: "Printers and scanners are peripheral devices." },
        { tu: "resolution", am: "/ˌrezəˈluːʃn/", nghia: "độ phân giải", cau: "A Full HD screen has a resolution of 1920 by 1080 pixels." },
        { tu: "refresh rate", am: "/rɪˈfreʃ reɪt/", nghia: "tần số quét", cau: "A higher refresh rate makes moving pictures smoother." },
        { tu: "response time", am: "/rɪˈspɒns taɪm/", nghia: "thời gian phản hồi", cau: "Good monitors have a response time of one millisecond." },
        { tu: "port", am: "/pɔːt/", nghia: "cổng kết nối", cau: "Plug the projector cable into the HDMI port." },
        { tu: "driver", am: "/ˈdraɪvə(r)/", nghia: "trình điều khiển", cau: "Some printers need a driver before you can use them." },
        { tu: "plug and play", am: "/ˌplʌɡ ən ˈpleɪ/", nghia: "cắm là chạy", cau: "Thanks to plug and play, a USB mouse works at once." },
        { tu: "pair", am: "/peə(r)/", nghia: "ghép đôi", cau: "You must pair the speaker with your phone first." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Đọc và giải thích thông số", en: "Reading and explaining specifications" }, mau: ["This monitor is twenty-four inches, Full HD, with a refresh rate of seventy-five hertz.", "The printer prints thirty pages per minute at six hundred dpi."] },
          { chucNang: { vi: "Hướng dẫn từng bước", en: "Giving step-by-step instructions" }, mau: ["First, turn on Bluetooth. Then, click Add device. Finally, choose the speaker.", "Plug in the cable, open File Explorer and open the DCIM folder."] },
          { chucNang: { vi: "So sánh hai lựa chọn", en: "Comparing two options" }, mau: ["HDMI carries both sound and pictures, while VGA carries only pictures.", "A laser printer is faster than an inkjet printer."] }
        ],
        through: { vi: "Học sinh nói và viết tiếng Anh khi đọc thông số thiết bị thật, khi hướng dẫn bạn ghép đôi loa bluetooth, khi sửa câu sai và khi đọc kết quả chương trình tính số điểm ảnh.", en: "Ss speak and write English when they read real device specifications, guide a partner to pair a Bluetooth speaker, correct false statements and read the output of the pixel program." }
      },
      c4: {
        content: { vi: "Thiết bị vào – ra thông dụng và thông số của chúng; cổng kết nối VGA, HDMI, USB, cổng mạng; kết nối qua cáp, plug & play, ghép đôi bluetooth.", en: "Common input and output devices and their specifications; VGA, HDMI, USB and network ports; connecting by cable, plug and play, Bluetooth pairing." },
        communication: { vi: "Dùng mẫu câu ở mục b để đọc thông số, hướng dẫn từng bước và so sánh.", en: "Use the frames in b) to read specifications, give instructions and compare." },
        cognition: { vi: "Phân loại thiết bị vào/ra; giải thích ý nghĩa thông số; chọn cổng và cách kết nối phù hợp cho một thiết bị.", en: "Classify input and output devices; explain what specifications mean; choose the right port and connection for a device." },
        culture: { vi: "Đọc tài liệu kĩ thuật trước khi kết nối; tháo thiết bị an toàn; chỉnh độ sáng, tốc độ chuột để bảo vệ mắt và làm việc hiệu quả; tôn trọng quy định dùng điện thoại ở trường.", en: "Read the manual before connecting; eject devices safely; adjust brightness and mouse speed to protect your eyes and work well; follow school rules on phones." }
      },
      phieu: {
        tomTat: [
          "Input devices (keyboard, mouse, scanner, camera) send data into the computer; output devices (monitor, printer, projector) send information out; USB storage works both ways.",
          "Mouse: connection type and resolution (dpi); speed can be adjusted. Monitor: size (inches), resolution, colour depth, refresh rate (Hz), response time (ms). Printer: resolution (dpi), paper size, speed (pages per minute), colour, connection.",
          "VGA sends analogue pictures only; HDMI sends digital sound and pictures; USB is a serial, multi-purpose port; the network port connects devices over a network.",
          "Many devices work at once thanks to plug and play; some need a driver, connection settings or Bluetooth pairing. Always read the device manual."
        ],
        viDu: {
          de: "Explain the monitor specification “24 inch, 1920 × 1080, 75 Hz, 1 ms”.",
          buoc: [
            "Step 1 – 24 inch is the length of the diagonal of the screen.",
            "Step 2 – 1920 × 1080 (Full HD) is the number of pixels across and down: more than two million pixels.",
            "Step 3 – 75 Hz: the picture is redrawn 75 times a second; 1 ms: a pixel changes colour in one millisecond, so moving pictures look smooth."
          ]
        },
        cau: [
          { loai: "chon", de: "Which port sends both sound and pictures as a digital signal?", chon: ["VGA", "HDMI", "PS/2", "COM"], dung: 1, dap: "B. HDMI." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["driver", "trình điều khiển"], ["refresh rate", "tần số quét"], ["pair", "ghép đôi"], ["port", "cổng kết nối"]], dap: "1 – trình điều khiển; 2 – tần số quét; 3 – ghép đôi; 4 – cổng kết nối." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "A USB flash drive can be both an input and an output device.", dung: true }, { en: "VGA carries sound and pictures.", dung: false }, { en: "A thermal printer is often used for shop receipts.", dung: true }, { en: "Bluetooth works over a distance of hundreds of metres.", dung: false }], dap: "T – F – T – F (Bluetooth: under about 10 m)." },
          { loai: "tinh", de: "How many pixels does a 1920 × 1080 screen have? How many colours can 24-bit colour show?", dap: "2 073 600 pixels; 2^24 = 16 777 216 colours (about 16.7 million)." },
          { loai: "giaiThich", de: "Explain in English how to get photos from a camera to a computer with a USB cable.", dap: "Plug in the cable, choose USB Mode Mass Storage, open File Explorer, open the camera drive and the DCIM folder, then copy the photos." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 5, tr.27–31."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được thông số cơ bản của chuột, màn hình, máy in và giải thích ý nghĩa.", en: "States the basic specifications of a mouse, monitor and printer and explains them." },
          { vi: "Nhận biết cổng VGA, HDMI, USB, cổng mạng và chọn đúng cổng.", en: "Recognises VGA, HDMI, USB and network ports and chooses the right one." },
          { vi: "Kết nối được thiết bị qua cáp USB hoặc bluetooth và tuỳ chỉnh được chuột, độ sáng màn hình.", en: "Connects a device by USB cable or Bluetooth and adjusts the mouse and screen brightness." }
        ],
        ngonNgu: [
          { vi: "Đọc đúng thông số (inch, pixel, Hz, ms, dpi, pages per minute).", en: "Reads specifications correctly (inches, pixels, Hz, ms, dpi, pages per minute)." },
          { vi: "Hướng dẫn được từng bước bằng First, Then, Finally.", en: "Gives step-by-step instructions with First, Then, Finally." }
        ],
        exit: [
          { vi: "Viết một câu tiếng Anh so sánh HDMI và VGA.", en: "Write one English sentence comparing HDMI and VGA." },
          { vi: "Nêu hai thông số của máy in.", en: "Name two printer specifications." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: máy tính kết nối với thiết bị số thế nào?", en: "Warm-up: how does a computer connect to devices?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu được các cách kết nối đã biết.", en: "Know the objectives; meet the key words; name the ways of connecting you already know." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Danh sách cách kết nối (cáp, wifi, bluetooth); kết quả ghép thẻ.", en: "A list of ways to connect (cable, Wi-Fi, Bluetooth); the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi khởi động (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the warm-up question (slide 5) and explains the matching game (slide 6).", noi: [["How do you connect your phone to a computer?", "Em kết nối điện thoại với máy tính bằng cách nào?"]] },
          thucHien: { vi: "HS đọc từ, thảo luận cặp đôi, chơi ghép thẻ.", en: "Ss read the words, discuss in pairs and play the matching game.", noi: [["Talk with your partner for one minute.", "Trao đổi với bạn bên cạnh một phút."]] },
          baoCao: { vi: "Vài cặp nêu cách kết nối đã dùng.", en: "Some pairs share the ways they have connected devices.", noi: [["What did you use: a cable or Bluetooth?", "Em dùng cáp hay bluetooth?"]] },
          ketLuan: { vi: "GV dẫn vào bài: thiết bị khác nhau thì thông số và cách kết nối khác nhau.", en: "T leads in: different devices have different specifications and ways to connect.", noi: [["Let's learn the specifications first.", "Trước hết tìm hiểu các thông số."]] }
        } },
      { ten: { vi: "Hình thành kiến thức 1: thiết bị vào – ra và thông số", en: "New knowledge 1: input and output devices and their specifications" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Biết thông số cơ bản của chuột, màn hình, máy in; tuỳ chỉnh được chuột.", en: "Know the basic specifications of a mouse, monitor and printer; adjust the mouse." },
        noiDung: { vi: "Hoạt động 1; chuột (dpi, tốc độ) và Hình 5.1; màn hình Hình 5.2; máy in Hình 5.3; chương trình Python tính số điểm ảnh, số màu; Đúng/Sai.", en: "Activity 1; the mouse (dpi, speed) and Figure 5.1; the monitor in Figure 5.2; printers in Figure 5.3; a Python program for pixels and colours; true/false." },
        sanPham: { vi: "Bảng thiết bị – thông số; tốc độ chuột đã chỉnh; kết quả chương trình.", en: "A table of devices and specifications; the adjusted mouse speed; the program output." },
        toChuc: {
          chuyenGiao: { vi: "GV giao Hoạt động 1 và tuỳ chỉnh chuột (slide 7), giảng màn hình (slide 8), máy in (slide 9), giao thực hành (slide 10).", en: "T sets Activity 1 and the mouse task (slide 7), explains monitors (slide 8) and printers (slide 9), and sets the hands-on task (slide 10).", noi: [["Open Settings, Bluetooth and devices, Mouse.", "Mở Settings → Bluetooth & devices → Mouse."]] },
          thucHien: { vi: "Nhóm chỉnh tốc độ chuột, đổi nút chính rồi đổi lại; chạy chương trình với thông số màn hình phòng tin.", en: "Groups change the mouse speed, swap the primary button and swap it back; they run the program with the lab monitor's specifications.", noi: [["Drag the slider to the left.", "Kéo con trượt sang trái."]] },
          baoCao: { vi: "Hai nhóm đọc thông số màn hình bằng tiếng Anh; cả lớp chơi Đúng/Sai (slide 11).", en: "Two groups read the monitor specifications in English; the class plays true/false (slide 11).", noi: [["Read the specifications aloud.", "Đọc to các thông số."]] },
          ketLuan: { vi: "GV chốt bảng thông số chuột, màn hình, máy in.", en: "T sums up the table of mouse, monitor and printer specifications.", noi: [["Understanding specifications helps you choose the right device.", "Hiểu thông số giúp chọn đúng thiết bị."]] }
        } },
      { ten: { vi: "Hình thành kiến thức 2: cổng kết nối và cách kết nối", en: "New knowledge 2: ports and ways to connect" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Nhận biết các cổng; kết nối được máy tính với máy ảnh, điện thoại qua USB và với loa qua bluetooth.", en: "Recognise the ports; connect a computer to a camera or phone by USB and to a speaker by Bluetooth." },
        noiDung: { vi: "Hoạt động 2, Hình 5.4; plug & play, tài liệu kĩ thuật; Ví dụ 1 Hình 5.5; Ví dụ 2 Hình 5.6; luyện tập SGK; hỏi trợ lí AI và đối chiếu tài liệu hãng.", en: "Activity 2 and Figure 5.4; plug and play, manuals; Example 1 and Figure 5.5; Example 2 and Figure 5.6; textbook practice; asking an AI assistant and checking the maker's manual." },
        sanPham: { vi: "Tên các cổng A–F; ảnh lấy về máy; loa bluetooth phát nhạc.", en: "Names of ports A–F; photos copied to the computer; a Bluetooth speaker playing music." },
        toChuc: {
          chuyenGiao: { vi: "GV giao Hoạt động 2 (slide 12), giảng cách kết nối và Ví dụ 1 (slide 13), Ví dụ 2 (slide 14), giao luyện tập (slide 15), bàn về hỏi AI (slide 16).", en: "T sets Activity 2 (slide 12), explains connecting and Example 1 (slide 13) and Example 2 (slide 14), sets the practice (slide 15) and discusses asking AI (slide 16).", noi: [["Which port would you use for a projector with sound?", "Máy chiếu cần cả âm thanh thì dùng cổng nào?"]] },
          thucHien: { vi: "Nhóm lấy ảnh từ điện thoại qua USB, ghép đôi loa bluetooth với máy tính hoặc điện thoại, một bạn đọc hướng dẫn bằng tiếng Anh.", en: "Groups copy photos from a phone by USB and pair a Bluetooth speaker with a computer or phone; one student reads the steps in English.", noi: [["First, put the speaker in pairing mode.", "Trước tiên, đưa loa vào chế độ ghép đôi."]] },
          baoCao: { vi: "Nhóm báo cáo kết quả, nêu lỗi gặp phải và cách xử lí.", en: "Groups report their results, the problems they met and how they solved them.", noi: [["What problem did you have? How did you fix it?", "Nhóm gặp lỗi gì, xử lí thế nào?"]] },
          ketLuan: { vi: "GV chốt: không có cách kết nối chung; cần đọc tài liệu kĩ thuật; tháo thiết bị an toàn trước khi rút cáp.", en: "T concludes: there is no single way to connect; read the manual; eject devices safely before unplugging.", noi: [["Always eject before you unplug.", "Luôn tháo an toàn trước khi rút cáp."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ HDMI.", en: "A 6-box game; the HDMI crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá HDMI.", en: "Mystery box answers; the keyword HDMI." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; câu hỏi SGK; vận dụng: tìm hiểu máy quét ảnh, máy chiếu; chuẩn bị Bài 6.", en: "Key points; textbook questions; application: find out about scanners and projectors; preparing for Lesson 6." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 6 (slide 20).", en: "T comments and asks Ss to prepare Lesson 6 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 1. Máy tính và xã hội tri thức", en: "Topic 1. Computers and the knowledge society" },
      tieu: { vi: "Bài 5. Kết nối máy tính với các thiết bị số", en: "Lesson 5. Connecting a computer to digital devices" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we connect the computer to the world around it.", "Chào cả lớp. Hôm nay ta kết nối máy tính với các thiết bị xung quanh."],
        ["Lesson 5: Connecting a computer to digital devices.", "Bài 5: Kết nối máy tính với các thiết bị số."]
      ],
      lenh: [["Open your textbooks to page 27, please.", "Các em mở sách trang 27."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết một số thông số cơ bản của thiết bị vào – ra thông dụng, cách kết nối với máy tính và tuỳ chỉnh được một vài chức năng cơ bản.", en: "Know some basic specifications of common input and output devices, how to connect them and how to adjust some basic functions." },
          { vi: "Đọc hiểu và giải thích được một số thông số cơ bản của thiết bị số trong tài liệu để kết nối chúng với máy tính.", en: "Read and explain basic specifications of digital devices in manuals in order to connect them to a computer." },
          { vi: "Đọc thông số và hướng dẫn từng bước bằng tiếng Anh.", en: "Read specifications and give step-by-step instructions in English." }
        ] }
      ],
      giang: [["By the end of the lesson, you will connect a Bluetooth speaker by yourselves.", "Cuối bài, các em sẽ tự kết nối được loa bluetooth."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Kết nối, tuỳ chỉnh và tháo an toàn thiết bị số; đọc tài liệu kĩ thuật để xử lí sự cố kết nối.", en: "Connect, adjust and safely eject digital devices; read manuals to solve connection problems." }],
            [{ vi: "AI", en: "AI" }, { vi: "Hỏi trợ lí AI cách kết nối một thiết bị, rồi đối chiếu với tài liệu của hãng trước khi làm.", en: "Ask an AI assistant how to connect a device, then check it against the maker's manual before you do it." }]
          ] } }
      ],
      giang: [["AI can help, but the maker's manual is the final word.", "AI có thể giúp, nhưng tài liệu của hãng mới là căn cứ cuối cùng."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["peripheral device", "/pəˈrɪfərəl dɪˈvaɪs/", "thiết bị ngoại vi"],
            ["resolution", "/ˌrezəˈluːʃn/", "độ phân giải"],
            ["refresh rate", "/rɪˈfreʃ reɪt/", "tần số quét"],
            ["response time", "/rɪˈspɒns taɪm/", "thời gian phản hồi"],
            ["port", "/pɔːt/", "cổng kết nối"],
            ["driver", "/ˈdraɪvə(r)/", "trình điều khiển"],
            ["plug and play", "/ˌplʌɡ ən ˈpleɪ/", "cắm là chạy"],
            ["pair", "/peə(r)/", "ghép đôi"]
          ] } }
      ],
      tu: [["peripheral", "/pəˈrɪfərəl/", "ngoại vi"], ["dpi (dots per inch)", "/ˌdiː piː ˈaɪ/", "số điểm trên một inch"]],
      giang: [["Stress the second syllable: pe-RI-phe-ral.", "Nhấn trọng âm âm tiết thứ hai: pe-RI-phe-ral."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Kết nối thế nào, cần tuỳ chỉnh gì?", en: "How do we connect them, and what do we adjust?" },
      khoi: [
        { p: { vi: "Các thiết bị số trao đổi dữ liệu với máy tính rất đa dạng. Một số thiết bị không tự xử lí thông tin được, chỉ làm việc khi kết nối với máy tính. Việc kết nối thực hiện như thế nào, cần tuỳ chỉnh gì?", en: "Many digital devices exchange data with a computer. Some cannot process information on their own and only work when connected. How do we connect them, and what do we need to adjust?" } },
        { ds: [
          { vi: "Bằng cáp qua cổng: USB, HDMI, VGA, cổng mạng.", en: "By cable through ports: USB, HDMI, VGA, network." },
          { vi: "Không dây: wifi, bluetooth.", en: "Wireless: Wi-Fi, Bluetooth." }
        ] }
      ],
      giang: [["Think of the devices on your desk at home. How are they connected?", "Nghĩ về thiết bị trên bàn học ở nhà: chúng kết nối thế nào?"]],
      hoiGV: [["Which devices work only when connected to a computer?", "Thiết bị nào chỉ làm việc khi nối với máy tính?", "Chuột, bàn phím, máy in, máy quét…"]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["port", "cổng kết nối"],
          ["driver", "trình điều khiển"],
          ["resolution", "độ phân giải"],
          ["refresh rate", "tần số quét"],
          ["pair", "ghép đôi"],
          ["printer", "máy in"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1a. Thiết bị vào – ra · Chuột", en: "Period 1 · 1a. Input and output devices · The mouse" },
      tieu: { vi: "Hoạt động 1 và tuỳ chỉnh chuột", en: "Activity 1 and adjusting the mouse" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Thiết bị vào**: bàn phím, chuột, máy đọc mã vạch, máy quét ảnh, camera số.", en: "**Input devices**: keyboard, mouse, barcode reader, scanner, digital camera." },
            { vi: "**Thiết bị ra**: màn hình, máy in, máy chiếu, loa.", en: "**Output devices**: monitor, printer, projector, speakers." },
            { vi: "Bộ nhớ USB: trao đổi **hai chiều**, vừa vào vừa ra.", en: "USB storage: **two-way**, both input and output." },
            { vi: "Chuột: thông số là **cách kết nối** và **độ phân giải (dpi)**; khi dùng cần chỉnh **tốc độ**.", en: "Mouse: key specifications are **connection type** and **resolution (dpi)**; when using it, adjust its **speed**." }
          ] }],
          [{ hinh: "tin11-bai05/tin11-h05-1.svg", alt: "Trang tuỳ chỉnh chuột trên Windows 11", chu: { vi: "Hình 5.1. Start → Settings → Bluetooth & devices → Mouse", en: "Figure 5.1. Start → Settings → Bluetooth & devices → Mouse" } }]
        ] }
      ],
      giang: [
        ["Name some devices you can connect to a computer and say what they do.", "Kể một số thiết bị nối được với máy tính và chức năng của chúng."],
        ["Dpi means dots per inch: how many points the mouse detects when it moves one inch.", "dpi là số điểm chuột nhận ra khi di chuyển một inch."]
      ],
      lenh: [["Drag the Mouse pointer speed slider.", "Kéo con trượt Mouse pointer speed."]],
      hoiGV: [["Why do photo editors use a low mouse speed?", "Vì sao người chỉnh ảnh để tốc độ chuột thấp?", "Cần di chuyển rất nhỏ, chính xác."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1b. Thiết bị ra · Màn hình", en: "Period 1 · 1b. Output devices · The monitor" },
      tieu: { vi: "Thông số của màn hình", en: "Monitor specifications" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai05/tin11-h05-2.svg", alt: "Màn hình máy tính kèm thông số", chu: { vi: "Hình 5.2. Màn hình máy tính", en: "Figure 5.2. A computer monitor" } }],
          [{ ds: [
            { vi: "**Kích thước**: độ dài đường chéo, tính bằng inch.", en: "**Size**: the length of the diagonal, in inches." },
            { vi: "**Độ phân giải**: số điểm ảnh ngang × dọc (VGA 640 × 480, Full HD 1920 × 1080).", en: "**Resolution**: pixels across × down (VGA 640 × 480, Full HD 1920 × 1080)." },
            { vi: "**Màu**: đơn sắc 2 màu; màu 24 bit khoảng 16,7 triệu màu.", en: "**Colour**: monochrome has 2 colours; 24-bit colour has about 16.7 million." },
            { vi: "**Tần số quét**: số lần vẽ lại ảnh mỗi giây (50–100 Hz); càng cao càng đỡ mỏi mắt.", en: "**Refresh rate**: times the picture is redrawn per second (50–100 Hz); higher is easier on the eyes." },
            { vi: "**Thời gian phản hồi**: thời gian đổi màu một điểm ảnh; màn hình tốt khoảng 1 ms.", en: "**Response time**: time to change a pixel's colour; good monitors take about 1 ms." }
          ] }]
        ] },
        { p: { vi: "Tuỳ chỉnh chủ yếu là **độ sáng**: nút trên màn hình rời, hoặc phím trên máy xách tay (tuỳ hãng).", en: "The main adjustment is **brightness**: buttons on a separate monitor, or keys on a laptop (depending on the maker)." } }
      ],
      giang: [
        ["Read with me: twenty-four inches, Full HD, seventy-five hertz, one millisecond.", "Đọc cùng thầy: 24 inch, Full HD, 75 Hz, 1 ms."],
        ["A higher refresh rate means less flicker and less eye strain.", "Tần số quét cao thì ít nháy, đỡ mỏi mắt."]
      ],
      hoiGV: [["Which is sharper on the same size: VGA or Full HD?", "Cùng kích thước, VGA hay Full HD nét hơn?", "Full HD, vì nhiều điểm ảnh hơn."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1b. Thiết bị ra · Máy in", en: "Period 1 · 1b. Output devices · Printers" },
      tieu: { vi: "Các loại máy in và thông số", en: "Types of printers and their specifications" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai05/tin11-h05-3.svg", alt: "Máy in kim, laser, phun, nhiệt", chu: { vi: "Hình 5.3. Một số loại máy in", en: "Figure 5.3. Some types of printers" } }],
          [{ bang: {
            dau: [{ vi: "Loại", en: "Type" }, { vi: "Hay dùng để", en: "Often used for" }],
            hang: [
              [{ vi: "Máy in kim", en: "Dot matrix" }, { vi: "Hoá đơn nhiều liên", en: "Multi-copy invoices" }],
              [{ vi: "Máy in laser", en: "Laser" }, { vi: "In tài liệu", en: "Printing documents" }],
              [{ vi: "Máy in phun", en: "Inkjet" }, { vi: "Ảnh màu, phông bạt", en: "Colour photos, banners" }],
              [{ vi: "Máy in nhiệt", en: "Thermal" }, { vi: "Hoá đơn bán hàng", en: "Shop receipts" }]
            ] } }]
        ] },
        { p: { vi: "Thông số chung: **độ phân giải** (dpi; laser, phun 300–600 dpi hoặc hơn), **khổ giấy** (A4 phổ biến), **tốc độ in** (trang/phút), **in màu**, **cách kết nối**. Có máy in cần cài **trình điều khiển** trước lần dùng đầu tiên.", en: "Common specifications: **resolution** (dpi; laser and inkjet 300–600 dpi or more), **paper size** (A4 is most common), **speed** (pages per minute), **colour**, **connection**. Some printers need a **driver** before first use." } }
      ],
      giang: [
        ["A laser printer can print dozens of pages a minute; an inkjet may take minutes for one photo.", "Máy in laser in vài chục trang một phút; máy in phun có thể mất vài phút cho một ảnh."],
        ["On Windows 11, add a printer in Settings, Bluetooth and devices, Printers and scanners.", "Trên Windows 11, thêm máy in ở Settings → Bluetooth & devices → Printers & scanners."]
      ]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: thông số màn hình nói lên điều gì?", en: "Hands-on: what do monitor specifications tell us?" },
      khoi: [
        { so: [
          { vi: "Xem độ phân giải màn hình phòng tin: **Settings → System → Display → Display resolution**.", en: "Find the lab monitor's resolution: **Settings → System → Display → Display resolution**." },
          { vi: "Nhập chiều ngang, chiều dọc, số bit màu và tần số quét vào chương trình.", en: "Type the width, height, colour bits and refresh rate into the program." },
          { vi: "Đọc kết quả bằng tiếng Anh.", en: "Read the result in English." }
        ] },
        { py: "ngang = int(input(\"Pixels across: \"))\ndoc = int(input(\"Pixels down: \"))\nbit_mau = int(input(\"Colour bits: \"))\nhz = int(input(\"Refresh rate (Hz): \"))\nprint(\"Total pixels:\", ngang * doc)\nprint(\"Colours:\", 2 ** bit_mau)\nprint(\"One picture lasts\", round(1000 / hz, 1), \"ms\")", vao: "1920\n1080\n24\n60" }
      ],
      giang: [
        ["Full HD has about two million pixels and 24-bit colour gives more than sixteen million colours.", "Full HD có khoảng hai triệu điểm ảnh, màu 24 bit cho hơn 16 triệu màu."],
        ["At sixty hertz, each picture stays on the screen for about seventeen milliseconds.", "Ở 60 Hz, mỗi hình hiện khoảng 17 mili giây."]
      ],
      lenh: [["Click Run.", "Bấm Chạy."], ["Change the numbers for your monitor.", "Đổi số theo màn hình của nhóm."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Bộ nhớ USB vừa là thiết bị vào, vừa là thiết bị ra.", en: "USB storage is both an input and an output device.", dung: true },
          { vi: "Kích thước màn hình đo theo chiều ngang, tính bằng cm.", en: "Monitor size is measured across the screen in centimetres.", dung: false, giai: { vi: "Đo đường chéo, tính bằng inch.", en: "It is the diagonal, in inches." } },
          { vi: "Máy in nhiệt thường dùng in hoá đơn bán hàng.", en: "Thermal printers are often used for shop receipts.", dung: true },
          { vi: "Tần số quét càng thấp, hình ảnh càng mượt.", en: "The lower the refresh rate, the smoother the picture.", dung: false, giai: { vi: "Tần số quét càng cao ảnh càng không giật.", en: "A higher refresh rate gives a smoother picture." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2a. Các cổng kết nối", en: "Period 2 · 2a. Ports" },
      tieu: { vi: "Hoạt động 2: cổng kết nối của máy tính", en: "Activity 2: the computer's ports" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai05/tin11-h05-4.svg", alt: "Các cổng A đến F của máy tính", chu: { vi: "Hình 5.4. Một số cổng kết nối", en: "Figure 5.4. Some computer ports" } }],
          [{ bang: {
            dau: [{ vi: "Cổng", en: "Port" }, { vi: "Đặc điểm", en: "Features" }],
            hang: [
              [{ vi: "A – VGA", en: "A – VGA" }, { vi: "Tín hiệu tương tự, chỉ hình ảnh", en: "Analogue signal, pictures only" }],
              [{ vi: "B – HDMI", en: "B – HDMI" }, { vi: "Tín hiệu số, cả âm thanh và hình ảnh, băng thông lớn", en: "Digital signal, sound and pictures, high bandwidth" }],
              [{ vi: "C, D, E – USB", en: "C, D, E – USB" }, { vi: "Truyền tuần tự, đa năng; thay cổng COM, Parallel, PS/2", en: "Serial, multi-purpose; replaced COM, Parallel and PS/2" }],
              [{ vi: "F – cổng mạng", en: "F – network" }, { vi: "Kết nối thiết bị qua mạng", en: "Connects devices over a network" }]
            ] } }]
        ] }
      ],
      giang: [
        ["Look at Figure 5.4 and name ports A to F.", "Xem Hình 5.4, gọi tên các cổng A đến F."],
        ["HDMI carries both sound and pictures, while VGA carries only pictures.", "HDMI truyền cả âm thanh và hình ảnh, còn VGA chỉ truyền hình ảnh."]
      ],
      hoiGV: [["The projector shows the picture but there is no sound. Which cable might we be using?", "Máy chiếu có hình mà không có tiếng, có thể đang dùng cáp nào?", "Cáp VGA (không truyền âm thanh)."]]
    },
    /* 13 */ { phut: 7,
      hd: { vi: "Tiết 2 · 2b. Kết nối máy tính với thiết bị số", en: "Period 2 · 2b. Connecting to digital devices" },
      tieu: { vi: "Plug & play và Ví dụ 1: lấy ảnh từ máy ảnh", en: "Plug and play and Example 1: photos from a camera" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Không có cách kết nối chung cho mọi thiết bị → đọc **tài liệu kĩ thuật** của hãng.", en: "There is no single way to connect every device → read the maker's **manual**." },
            { vi: "**Plug & play**: cắm cáp là dùng được ngay (chuột, bộ nhớ USB). Có thiết bị phải thiết lập **tham số kết nối**.", en: "**Plug and play**: plug in and use at once (mouse, USB storage). Some devices need **connection settings**." },
            { vi: "Máy ảnh qua cáp USB hiện “**USB Mode, Mass Storage**”: thẻ nhớ thành một ổ đĩa ngoài.", en: "A camera on USB shows “**USB Mode, Mass Storage**”: its memory card becomes an external drive." }
          ] }],
          [{ hinh: "tin11-bai05/tin11-h05-5.svg", alt: "Máy ảnh nối cáp USB, ổ mới trong File Explorer", chu: { vi: "Hình 5.5. Kết nối máy ảnh với máy tính để lấy ảnh", en: "Figure 5.5. Connecting a camera to get photos" } }]
        ] },
        { so: [
          { vi: "Cắm cáp USB nối máy ảnh với máy tính.", en: "Plug the USB cable into the camera and the computer." },
          { vi: "Mở **File Explorer**, chọn ổ mới của máy ảnh.", en: "Open **File Explorer** and choose the camera's new drive." },
          { vi: "Mở thư mục **DCIM**, sao chép ảnh sang máy tính.", en: "Open the **DCIM** folder and copy the photos to the computer." }
        ] }
      ],
      giang: [["DCIM stands for Digital Camera Images. Photos are always kept there.", "DCIM là viết tắt của Digital Camera Images, nơi luôn chứa ảnh."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2b. Ví dụ 2: kết nối qua bluetooth", en: "Period 2 · 2b. Example 2: connecting by Bluetooth" },
      tieu: { vi: "Ghép đôi thiết bị bluetooth", en: "Pairing a Bluetooth device" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai05/tin11-h05-6.svg", alt: "Giao diện bluetooth trên Windows 11 và điện thoại", chu: { vi: "Hình 5.6. Ghép đôi bluetooth trên PC và điện thoại", en: "Figure 5.6. Bluetooth pairing on a PC and a phone" } }],
          [{ p: { vi: "Bluetooth: không dây, khoảng cách gần (**dưới 10 m**). Trước khi kết nối lần đầu phải **ghép đôi** (pairing) để trao đổi tham số kết nối.", en: "Bluetooth: wireless, short range (**under 10 m**). Before the first connection, devices must **pair** to exchange connection settings." } },
           { so: [
             { vi: "Bật loa/tai nghe ở chế độ ghép đôi.", en: "Put the speaker or headphones in pairing mode." },
             { vi: "Windows 11: **Start → Settings → Bluetooth & devices → Add device → Bluetooth**.", en: "Windows 11: **Start → Settings → Bluetooth & devices → Add device → Bluetooth**." },
             { vi: "Chọn tên thiết bị, gõ mã PIN nếu được hỏi, chọn **Done**.", en: "Choose the device name, type the PIN if asked, then click **Done**." }
           ] }]
        ] }
      ],
      giang: [
        ["You pair a device only once. Next time, just turn on Bluetooth and choose its name.", "Chỉ ghép đôi một lần; lần sau bật bluetooth và chọn tên là được."]
      ],
      lenh: [["First, turn on Bluetooth. Then, click Add device.", "Trước tiên bật bluetooth, sau đó bấm Add device."]]
    },
    /* 15 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập · Thực hành", en: "Period 2 · Practice · Hands-on" },
      tieu: { vi: "Thực hành: lấy ảnh từ điện thoại và phát nhạc qua loa bluetooth", en: "Hands-on: copy photos from a phone and play music on a Bluetooth speaker" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Nhiệm vụ 1 – cáp USB**", en: "**Task 1 – USB cable**" } },
           { so: [
             { vi: "Mở khoá điện thoại Android, cắm cáp vào máy tính.", en: "Unlock the Android phone and plug it into the computer." },
             { vi: "Chạm thông báo USB, ở “Use USB for” chọn **File Transfer**.", en: "Tap the USB notification and choose **File Transfer** under “Use USB for”." },
             { vi: "File Explorer → tên điện thoại → **DCIM** → sao chép ảnh.", en: "File Explorer → the phone → **DCIM** → copy the photos." },
             { vi: "**Tháo an toàn** (eject) rồi mới rút cáp.", en: "**Eject** the phone before you unplug it." }
           ] }],
          [{ p: { vi: "**Nhiệm vụ 2 – bluetooth**", en: "**Task 2 – Bluetooth**" } },
           { so: [
             { vi: "Bật loa ở chế độ ghép đôi.", en: "Put the speaker in pairing mode." },
             { vi: "Ghép đôi từ máy tính (Add device → Bluetooth) hoặc điện thoại (Android: giữ ô Bluetooth → Pair new device; iPhone: Cài đặt → Bluetooth).", en: "Pair from the computer (Add device → Bluetooth) or a phone (Android: hold the Bluetooth tile → Pair new device; iPhone: Settings → Bluetooth)." },
             { vi: "Bật nhạc, nghe âm thanh phát ra loa.", en: "Play music and listen on the speaker." }
           ] }]
        ] },
        { ghiNho: [{ vi: "Một bạn đọc từng bước bằng tiếng Anh, bạn kia làm theo.", en: "One student reads each step in English; the partner follows." }] }
      ],
      giang: [["Work in pairs: one reads the steps in English, the other does them.", "Làm theo cặp: một bạn đọc bước bằng tiếng Anh, bạn kia thực hiện."]],
      lenh: [["Eject before you unplug.", "Tháo an toàn trước khi rút cáp."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Hỏi trợ lí AI cách kết nối thiết bị", en: "Asking an AI assistant how to connect a device" },
      khoi: [
        { ds: [
          { vi: "Có thể hỏi trợ lí AI: “Làm thế nào để kết nối máy in X với Windows 11 qua wifi?”", en: "You can ask an AI assistant: “How do I connect printer X to Windows 11 over Wi-Fi?”" },
          { vi: "AI có thể nhầm tên nút, nhầm đời máy hoặc dùng giao diện cũ (Windows 10).", en: "AI may get button names, models or old screens (Windows 10) wrong." },
          { vi: "Luôn **đối chiếu** với tài liệu kĩ thuật hoặc trang hỗ trợ chính thức của hãng trước khi làm.", en: "Always **check** against the manual or the maker's official support page before you act." }
        ] },
        { hoi: { cau: { vi: "Trợ lí AI hướng dẫn chọn “Bluetooth & other devices”, nhưng máy em không có mục này. Em làm gì?", en: "An AI assistant says to choose “Bluetooth & other devices”, but your computer has no such item. What do you do?" }, chon: [{ vi: "Bỏ cuộc", en: "Give up" }, { vi: "Tìm mục tương tự trên Windows 11 (Bluetooth & devices) và xem trang hỗ trợ của Microsoft", en: "Look for the similar item on Windows 11 (Bluetooth & devices) and check Microsoft's support page" }, { vi: "Cài lại Windows", en: "Reinstall Windows" }], dung: 1, giai: { vi: "Đó là tên mục trên Windows 10; Windows 11 đổi thành Bluetooth & devices.", en: "That is the Windows 10 name; Windows 11 calls it Bluetooth & devices." } } }
      ],
      giang: [["AI is a helpful assistant, not the final authority.", "AI là trợ lí hữu ích, không phải căn cứ cuối cùng."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Cổng nào truyền cả âm thanh và hình ảnh?", en: "Which port carries both sound and pictures?" }, chon: ["VGA", "HDMI", "PS/2"], dung: 1, dap: { vi: "HDMI.", en: "HDMI." } },
          { cau: { vi: "Độ phân giải Full HD là bao nhiêu?", en: "What is the Full HD resolution?" }, chon: ["640 × 480", "1920 × 1080", "1024 × 768"], dung: 1, dap: { vi: "1920 × 1080 điểm ảnh.", en: "1920 × 1080 pixels." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Nêu ba thông số của máy in.", en: "Name three printer specifications." }, dap: { vi: "Độ phân giải (dpi), khổ giấy, tốc độ in, in màu, cách kết nối.", en: "Resolution (dpi), paper size, printing speed, colour, connection." } },
          { cau: { vi: "Muốn dùng loa bluetooth mới lần đầu, phải làm gì trước?", en: "What must you do first with a new Bluetooth speaker?" }, dap: { vi: "Ghép đôi (pairing) loa với máy tính hoặc điện thoại.", en: "Pair the speaker with the computer or phone." } },
          { cau: { vi: "Thư mục nào chứa ảnh trong máy ảnh số?", en: "Which folder holds the photos on a digital camera?" }, chon: ["DCIM", "Windows", "Downloads"], dung: 0, dap: { vi: "DCIM.", en: "DCIM." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "HDMI", hang: [
          { dap: "HERTZ", vt: 0, goiY: { vi: "Đơn vị đo tần số quét của màn hình.", en: "The unit of a monitor's refresh rate." } },
          { dap: "DRIVER", vt: 0, goiY: { vi: "Trình điều khiển (tiếng Anh), nhiều máy in cần cài trước khi dùng.", en: "Software that many printers need before first use." } },
          { dap: "MONITOR", vt: 0, goiY: { vi: "Màn hình máy tính (tiếng Anh).", en: "The most common output device." } },
          { dap: "INKJET", vt: 0, goiY: { vi: "Loại máy in phun mực (tiếng Anh), hợp in ảnh màu.", en: "A printer that sprays tiny drops of ink." } }
        ], loiKet: { vi: "HDMI – cổng truyền cả âm thanh và hình ảnh bằng tín hiệu số.", en: "HDMI – the port that sends digital sound and pictures." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Mỗi thiết bị vào – ra có thông số riêng; hiểu thông số giúp chọn thiết bị phù hợp và tuỳ chỉnh khi cần.", en: "Each input or output device has its own specifications; understanding them helps you choose and adjust devices." },
          { vi: "VGA: tương tự, chỉ hình; HDMI: số, cả tiếng và hình; USB: tuần tự, đa năng; cổng mạng.", en: "VGA: analogue, pictures only; HDMI: digital, sound and pictures; USB: serial, multi-purpose; network port." },
          { vi: "Kết nối: plug & play, cài trình điều khiển, ghép đôi bluetooth; luôn đọc tài liệu kĩ thuật.", en: "Connecting: plug and play, installing a driver, Bluetooth pairing; always read the manual." }
        ] },
        { so: [
          { vi: "Hoàn thành Worksheet 5; trả lời câu hỏi SGK về thông số màn hình, máy in.", en: "Finish Worksheet 5; answer the textbook questions on monitor and printer specifications." },
          { vi: "Vận dụng: tìm hiểu máy quét ảnh hoặc máy chiếu (thiết bị vào hay ra, công nghệ, thông số).", en: "Application: find out about a scanner or a projector (input or output, technology, specifications)." },
          { vi: "Chuẩn bị Bài 6. Lưu trữ và chia sẻ tệp tin trên Internet.", en: "Prepare for Lesson 6. Storing and sharing files on the Internet." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 6. Lưu trữ và chia sẻ tệp tin trên Internet.", en: "See you in Lesson 6. Storing and sharing files on the Internet." } }],
      giang: [["Thank you, everyone. See you next lesson.", "Cảm ơn cả lớp. Hẹn gặp lại bài sau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Name one device that sends data into the computer and one that gets data out.", "Kể một thiết bị đưa dữ liệu vào máy và một thiết bị đưa ra.", "Input: keyboard, mouse; output: monitor, printer."]], "t": [["device", "/dɪˈvaɪs/", "thiết bị"]]}, "7": {"l": [["Open mouse settings and change the pointer speed.", "Mở cài đặt chuột và đổi tốc độ con trỏ."]], "t": [["pointer", "/ˈpɔɪntə/", "con trỏ"]], "m": "Nhắc HS đặt lại như cũ sau khi thử để lớp sau dùng."}, "8": {"g": [["Resolution is the number of pixels across and down the screen.", "Độ phân giải là số điểm ảnh theo chiều ngang và dọc."], ["Refresh rate, in hertz, is how many times the picture changes each second.", "Tần số quét (Hz) là số lần hình ảnh thay đổi mỗi giây."]], "q": [["Which is sharper on the same screen size, 1366×768 or 1920×1080?", "Cùng cỡ màn hình, 1366×768 hay 1920×1080 nét hơn?", "1920×1080"]], "t": [["resolution", "/ˌrezəˈluːʃn/", "độ phân giải"], ["pixel", "/ˈpɪksl/", "điểm ảnh"], ["refresh rate", "/rɪˈfreʃ reɪt/", "tần số quét"]]}, "9": {"g": [["Laser printers are fast and cheap per page; inkjet printers are good for colour photos.", "Máy in laser nhanh, rẻ mỗi trang; máy in phun hợp ảnh màu."]], "q": [["Which printer does a supermarket use for receipts?", "Siêu thị dùng loại máy in nào cho hoá đơn?", "A thermal printer (máy in nhiệt)."]], "t": [["ppm (pages per minute)", "/ˌpiː piː ˈem/", "số trang mỗi phút"], ["dpi", "/ˌdiː piː ˈaɪ/", "số điểm mỗi inch"]]}, "10": {"l": [["Find the resolution of your screen and tell your partner.", "Tìm độ phân giải màn hình máy em và nói với bạn."]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"q": [["Which port carries both picture and sound to a TV?", "Cổng nào truyền cả hình và tiếng đến ti vi?", "HDMI"]], "t": [["HDMI", "/ˌeɪtʃ diː em ˈaɪ/", "cổng HDMI"], ["USB", "/ˌjuː es ˈbiː/", "cổng USB"]], "m": "Cho HS quan sát mặt sau thùng máy trong phòng và chỉ tên từng cổng."}, "13": {"g": [["Plug and play means the computer finds the device and installs it by itself.", "Cắm là chạy nghĩa là máy tự nhận và cài thiết bị."]], "t": [["manual", "/ˈmænjuəl/", "sách hướng dẫn"]]}, "14": {"l": [["Turn on Bluetooth and pair your earphones.", "Bật Bluetooth và ghép nối tai nghe."]], "t": [["pair", "/peə/", "ghép nối"]], "m": "Nếu phòng máy không có Bluetooth, làm mẫu bằng điện thoại và loa của GV."}, "15": {"m": "Chỉ dùng ảnh của chính HS; nhắc không chép ảnh của người khác khi chưa được phép."}, "16": {"g": [["When you ask AI, give the device name, the model and your operating system.", "Khi hỏi AI, nêu tên thiết bị, mã máy và hệ điều hành."]], "q": [["Why should you check AI's steps with the manual?", "Vì sao nên đối chiếu các bước AI đưa ra với sách hướng dẫn?", "AI may be wrong or out of date (AI có thể sai hoặc cũ)."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What does the resolution of a monitor tell us?", "Độ phân giải màn hình cho ta biết gì?", "How many pixels it shows across and down."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
