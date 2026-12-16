/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 5. Thực hành chia sẻ tài nguyên trên mạng · Chủ đề 2
   PPCT ghi 4 tiết (1LT+3TH); bài giảng giữ khung 2 tiết (90 phút) như các bài khác, thầy có thể dùng thêm 2 tiết cho Luyện tập (slide 16)
   và cho HS làm lại các nhiệm vụ trên máy thật.
   Nguồn: trang tóm tắt tin-hoc/tin12-bai05.html (theo SGK Tin học 12 KNTT); PPCT Tin học 12 của tổ (AI 12.D2.MR2; PPCT không ghi mã năng lực số).
   Chưa đối chiếu với tệp PowerPoint Bài 5 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: tên mục trong Settings khác nhau giữa Windows 10 và 11 (đã ghi cả hai ở nơi trang tóm tắt có); việc tạm tắt tường lửa
   theo SGK chỉ nên làm khi thực hành và phải bật lại; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải theo nội dung bài.
   Hai chương trình Python tự viết, chỉ để minh hoạ: mô phỏng quyền chỉ đọc, đọc/ghi trên thư mục chia sẻ; kiểm tra đường dẫn mạng \\tên_máy\tên_chia_sẻ
   trên một mạng giả định (MAY_1, MAY_3).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai05/. */
window.BAI_GIANG = {
  ma: "tin12-bai05",
  tieuDe: { vi: "Bài 5. Thực hành chia sẻ tài nguyên trên mạng", en: "Lesson 5. Practice: sharing resources on a network" },
  tomTat: "../tin-hoc/tin12-bai05.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · PPCT ghi 4 tiết (1LT+3TH), thầy có thể dùng thêm 2 tiết cho HS thực hành lại các nhiệm vụ và phần luyện tập",
    thietBi: {
      gv: [
        { vi: "Phòng máy Windows 10/11 nối chung một mạng LAN; một máy in nối cổng USB với một máy; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A Windows 10/11 lab on one LAN; a USB printer attached to one computer; TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 5 (Phụ lục 2, 3); bảng ghi kết quả kiểm tra quyền.", en: "The vocabulary handout and Worksheet 5 (Appendices 2 and 3); a table for recording permission tests." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi.", en: "Informatics 12 textbook (Applied Informatics), notebook." },
        { vi: "Ôn Bài 3, Bài 4 (switch, địa chỉ IP).", en: "Revise Lessons 3 and 4 (switches, IP addresses)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, tên nút và hộp thoại tiếng Anh của Windows, một phần Worksheet 5. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ. Lớp khá: Mức 3 – HS hướng dẫn bạn chia sẻ thư mục bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, Windows button and dialog names in English, part of Worksheet 5. New classes: Level 1 – only the word list. Stronger classes: Level 3 – Ss guide a partner through sharing a folder in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 5; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "share", am: "/ʃeə/", nghia: "chia sẻ", cau: "Share the folder with Everyone." },
        { tu: "resource", am: "/rɪˈzɔːs/", nghia: "tài nguyên", cau: "Folders and printers are network resources." },
        { tu: "permission", am: "/pəˈmɪʃn/", nghia: "quyền truy cập", cau: "Choose the permission level Read." },
        { tu: "read-only", am: "/ˌriːd ˈəʊnli/", nghia: "chỉ đọc", cau: "A read-only folder cannot be changed by others." },
        { tu: "network discovery", am: "/ˈnetwɜːk dɪˈskʌvəri/", nghia: "phát hiện mạng", cau: "Turn on network discovery so computers can see each other." },
        { tu: "firewall", am: "/ˈfaɪəwɔːl/", nghia: "tường lửa", cau: "Always turn the firewall back on." },
        { tu: "driver", am: "/ˈdraɪvə/", nghia: "trình điều khiển", cau: "Windows installs the printer driver automatically." },
        { tu: "network path", am: "/ˈnetwɜːk ˌpɑːθ/", nghia: "đường dẫn mạng", cau: "The network path starts with two backslashes." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Hướng dẫn thao tác", en: "Giving instructions" }, mau: ["Right-click the folder and choose Properties.", "Select Everyone, then click Add."] },
          { chucNang: { vi: "Báo kết quả kiểm tra", en: "Reporting test results" }, mau: ["I can open the file, but I can't save it.", "Windows says Access denied."] },
          { chucNang: { vi: "Nêu điều kiện", en: "Stating conditions" }, mau: ["If the network is Public, other computers can't see MAY_1.", "MAY_1 must be on so that MAY_2 can print."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên nút, hộp thoại Windows (Properties, Sharing, Share, Everyone, Read/Write, Done), thông báo lỗi và kết quả hai chương trình.", en: "Ss use English when they read Windows buttons and dialogs (Properties, Sharing, Share, Everyone, Read/Write, Done), error messages and the output of the two programs." }
      },
      c4: {
        content: { vi: "Tài nguyên mạng, điều kiện chia sẻ; bật Private, Network discovery, File and printer sharing; chia sẻ thư mục với quyền Read, Read/Write, truy cập bằng \\\\tên_máy\\tên_chia_sẻ, dừng chia sẻ; chia sẻ và kết nối máy in; lỗi thường gặp.", en: "Network resources and sharing conditions; turning on Private, network discovery, file and printer sharing; sharing a folder with Read or Read/Write, opening it with \\\\computer\\share, stopping sharing; sharing and connecting a printer; common mistakes." },
        communication: { vi: "Dùng mẫu câu ở mục b để hướng dẫn, báo kết quả, nêu điều kiện.", en: "Use the frames in b) to give instructions, report results and state conditions." },
        cognition: { vi: "Chọn mức quyền phù hợp; tìm nguyên nhân khi không thấy máy, không mở được thư mục; cân nhắc an toàn dữ liệu.", en: "Choose suitable permissions; find causes when a computer or folder cannot be reached; think about data safety." },
        culture: { vi: "Tiết kiệm thiết bị, giấy mực trong văn phòng, trường học; tôn trọng dữ liệu của người khác trên thư mục chung.", en: "Saving devices, paper and ink in offices and schools; respecting other people's data in shared folders." }
      },
      phieu: {
        tomTat: [
          "Network resources are things one computer lets others use: folders, files, drives, printers and scanners.",
          "To share, computers must be on the same LAN with a Private network profile, network discovery and file and printer sharing turned on.",
          "Share a folder: right-click → Properties → Sharing → Share → Everyone → Add → choose Read or Read/Write → Share → Done; open it with \\\\computer\\share.",
          "Share a printer: Devices and Printers → Printer properties → Sharing → Share this printer; other computers add it in Printers & scanners."
        ],
        viDu: {
          de: "MAY_2 can open files in \\\\MAY_1\\ChiaSe12A but cannot save changes. Find the reason and fix it.",
          buoc: [
            "Step 1 – Opening works, so the network and sharing are fine.",
            "Step 2 – Saving fails with Access denied, so the permission level is Read.",
            "Step 3 – On MAY_1, change Everyone to Read/Write (only if editing is really needed), then test again."
          ]
        },
        cau: [
          { loai: "chon", de: "Which condition is needed for a computer to use a folder on another computer in a LAN?", chon: ["Both computers are the same brand", "The users are friends on social media", "The users pay the Internet provider", "The owner shares the folder and gives access permission"], dung: 3, dap: "D. Sharing is a setting inside the LAN; it works even without the Internet." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["permission", "quyền truy cập"], ["firewall", "tường lửa"], ["driver", "trình điều khiển"], ["network path", "đường dẫn mạng"]], dap: "1 – quyền truy cập; 2 – tường lửa; 3 – trình điều khiển; 4 – đường dẫn mạng." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "A Public network profile hides computers from each other by default.", dung: true }, { en: "With Read permission you can delete files.", dung: false }, { en: "A network path uses two backslashes.", dung: true }, { en: "MAY_2 can print to a shared printer while MAY_1 is switched off.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "An office has 5 computers. A printer costs 3 million dong. How much is saved by sharing one printer instead of buying one for each computer?", dap: "5 × 3 = 15 million; 15 − 3 = 12 million dong saved." },
          { loai: "giaiThich", de: "Explain in English why you should not give Read/Write to Everyone on an important folder.", dap: "Anyone on the network could change or delete the data, so give write permission only when it is really needed." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 5; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được điều kiện, thiết lập cần có để chia sẻ tài nguyên trong LAN.", en: "States the conditions and settings needed to share resources in a LAN." },
          { vi: "Chia sẻ thư mục với quyền chỉ đọc, đọc/ghi và dừng chia sẻ được.", en: "Shares a folder as Read or Read/Write and stops sharing." },
          { vi: "Chia sẻ máy in và kết nối tới máy in chia sẻ được.", en: "Shares a printer and connects to a shared printer." }
        ],
        ngonNgu: [
          { vi: "Dùng câu mệnh lệnh (Right-click…, Select…, Click…) đúng trình tự.", en: "Uses imperatives (Right-click…, Select…, Click…) in the right order." },
          { vi: "Dùng đúng share, permission, read-only, network path.", en: "Uses share, permission, read-only and network path correctly." }
        ],
        exit: [
          { vi: "Kể ba thiết lập cần bật trước khi chia sẻ.", en: "Name three settings to turn on before sharing." },
          { vi: "Viết đường dẫn mạng tới thư mục TaiLieu trên máy MAY_3.", en: "Write the network path to the folder TaiLieu on MAY_3." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: văn phòng 5 máy tính", en: "Warm-up: an office with 5 computers" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy lợi ích của chia sẻ tài nguyên.", en: "Know the objectives; meet the key words; see the benefits of sharing resources." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; tình huống văn phòng; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the office situation; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu tình huống (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), presents the situation (slide 5) and explains the matching game (slide 6).", noi: [["Do five people need five printers?", "Năm người có cần năm máy in không?"]] },
          thucHien: { vi: "Cặp đôi đề xuất cách dùng chung; chơi ghép thẻ.", en: "Pairs suggest ways to share; they play the matching game.", noi: [["How can everyone see the same documents without a USB stick?", "Làm sao mọi người xem cùng tài liệu mà không cần USB?"]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["We can share one printer on the network.", "Có thể chia sẻ một máy in trên mạng."]] },
          ketLuan: { vi: "GV dẫn vào bài thực hành.", en: "T leads in to the practical work.", noi: [["Today you will share folders and a printer yourselves.", "Hôm nay các em tự chia sẻ thư mục và máy in."]] }
        } },
      { ten: { vi: "Chuẩn bị; Nhiệm vụ 1: chia sẻ thư mục", en: "Preparation; Task 1: sharing a folder" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Bật các thiết lập cần thiết; chia sẻ thư mục, truy cập, kiểm tra quyền, dừng chia sẻ.", en: "Turn on the needed settings; share a folder, open it, test permissions and stop sharing." },
        noiDung: { vi: "Điều kiện chia sẻ; bật Private, Network discovery, File and printer sharing; chia sẻ ChiaSe12A; truy cập từ MAY_2; dừng chia sẻ; Đúng/Sai.", en: "Sharing conditions; turning on Private, network discovery, file and printer sharing; sharing ChiaSe12A; opening it from MAY_2; stopping sharing; true/false." },
        sanPham: { vi: "Thư mục ChiaSe12A được chia sẻ; bảng kết quả kiểm tra quyền.", en: "The shared ChiaSe12A folder; the permission test table." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu điều kiện (slide 7), làm mẫu các bước (slide 8–10).", en: "T states the conditions (slide 7) and demonstrates the steps (slides 8–10).", noi: [["Right-click the folder and choose Properties.", "Nháy chuột phải vào thư mục, chọn Properties."]] },
          thucHien: { vi: "Cặp máy làm theo: một máy chia sẻ, máy kia truy cập; ghi kết quả.", en: "Pairs of computers follow: one shares, the other connects; they record results.", noi: [["I can open the file, but I can't save it.", "Em mở được tệp nhưng không lưu được."]] },
          baoCao: { vi: "Cặp báo kết quả; cả lớp chơi Đúng/Sai (slide 11).", en: "Pairs report; the class plays true/false (slide 11).", noi: [["Windows says Access denied.", "Windows báo Access denied."]] },
          ketLuan: { vi: "GV chốt các bước và ý nghĩa mức quyền.", en: "T sums up the steps and what the permission levels mean.", noi: [["Give write permission only when it is needed.", "Chỉ cấp quyền ghi khi thật cần."]] }
        } },
      { ten: { vi: "Kiểm tra quyền; Nhiệm vụ 2: chia sẻ máy in; luyện tập", en: "Testing permissions; Task 2: sharing a printer; practice" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Hiểu tác dụng của mức quyền; chia sẻ, kết nối máy in; xử lí lỗi thường gặp.", en: "Understand permission levels; share and connect a printer; fix common mistakes." },
        noiDung: { vi: "Chương trình mô phỏng quyền; các bước chia sẻ máy in; lỗi thường gặp; chương trình kiểm tra đường dẫn mạng; luyện tập, chia sẻ ổ đĩa.", en: "The permission simulation; printer sharing steps; common mistakes; the network path checker; practice and sharing a drive." },
        sanPham: { vi: "Trang in thử từ MAY_2; câu trả lời luyện tập.", en: "A test page printed from MAY_2; practice answers." },
        toChuc: {
          chuyenGiao: { vi: "GV chạy chương trình quyền (slide 12), làm mẫu chia sẻ máy in (slide 13), nêu lỗi thường gặp (slide 14), chạy chương trình đường dẫn (slide 15), giao luyện tập (slide 16).", en: "T runs the permission program (slide 12), demonstrates printer sharing (slide 13), lists common mistakes (slide 14), runs the path checker (slide 15) and sets practice (slide 16).", noi: [["Tick Share this printer and give it a share name.", "Đánh dấu Share this printer và đặt tên chia sẻ."]] },
          thucHien: { vi: "Nhóm chia sẻ máy in, nhóm khác kết nối và in thử; HS chạy chương trình.", en: "One group shares the printer, another connects and prints a test page; Ss run the programs.", noi: [["MAY_1 must be on so that MAY_2 can print.", "MAY_1 phải bật thì MAY_2 mới in được."]] },
          baoCao: { vi: "Nhóm báo kết quả in thử; HS giải thích lỗi đường dẫn.", en: "Groups report the test print; Ss explain path errors.", noi: [["The path is wrong because it uses forward slashes.", "Đường dẫn sai vì dùng dấu gạch xuôi."]] },
          ketLuan: { vi: "GV chốt lợi ích và an toàn khi chia sẻ.", en: "T sums up the benefits and safety of sharing.", noi: [["Stop sharing when you no longer need it.", "Dừng chia sẻ khi không cần nữa."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ SHARE.", en: "A 6-box game; the SHARE crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá SHARE.", en: "Mystery box answers; the keyword SHARE." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; chia sẻ ổ đĩa chỉ đọc; chuẩn bị Bài 6.", en: "Key points; sharing a drive as read-only; preparing for Lesson 6." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, nhắc tắt chia sẻ, bật lại tường lửa; dặn chuẩn bị Bài 6 (slide 20).", en: "T comments, reminds Ss to stop sharing and turn the firewall back on, and asks them to prepare Lesson 6 (slide 20).", noi: [["Before you leave, turn the firewall back on.", "Trước khi về, hãy bật lại tường lửa."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 2. Mạng máy tính và Internet", en: "Topic 2. Computer networks and the Internet" },
      tieu: { vi: "Bài 5. Thực hành chia sẻ tài nguyên trên mạng", en: "Lesson 5. Practice: sharing resources on a network" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (PPCT 4 tiết)", en: "Time: 2 periods (4 in the syllabus)" } }
      ],
      giang: [
        ["Good morning, class. Today is a practical lesson.", "Chào cả lớp. Hôm nay là bài thực hành."],
        ["You will share folders and a printer on our lab network.", "Các em sẽ chia sẻ thư mục và máy in trên mạng phòng máy."]
      ],
      lenh: [["Sit in pairs: one computer is MAY_1, the other is MAY_2.", "Ngồi theo cặp: một máy là MAY_1, máy kia là MAY_2."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết điều kiện và các thiết lập cần có để chia sẻ tài nguyên trong mạng cục bộ (LAN).", en: "Know the conditions and settings needed to share resources in a LAN." },
          { vi: "Chia sẻ thư mục, tệp với quyền chỉ đọc hoặc đọc/ghi, và biết dừng chia sẻ.", en: "Share folders and files as read-only or read/write, and stop sharing." },
          { vi: "Chia sẻ máy in và kết nối tới máy in chia sẻ từ máy khác.", en: "Share a printer and connect to it from another computer." }
        ] }
      ],
      giang: [["By the end, your partner can print from your printer.", "Cuối bài, bạn cùng cặp in được bằng máy in của em."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Thiết lập chia sẻ, cấp quyền phù hợp, bảo vệ dữ liệu khi dùng chung.", en: "Set up sharing, give suitable permissions and protect shared data." }],
            [{ vi: "AI", en: "AI" }, "12.D2.MR2", { vi: "Hiểu cách dữ liệu được dùng chung trong mạng, nền tảng của các dịch vụ AI dùng chung.", en: "Understand how data is shared on a network, the basis of shared AI services." }]
          ] } }
      ],
      giang: [["Sharing is useful, but every share is also a door. Close the doors you do not need.", "Chia sẻ rất tiện, nhưng mỗi lần chia sẻ là mở một cánh cửa. Hãy đóng cửa không cần dùng."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["share", "/ʃeə/", "chia sẻ"],
            ["resource", "/rɪˈzɔːs/", "tài nguyên"],
            ["permission", "/pəˈmɪʃn/", "quyền truy cập"],
            ["read-only", "/ˌriːd ˈəʊnli/", "chỉ đọc"],
            ["network discovery", "/ˈnetwɜːk dɪˈskʌvəri/", "phát hiện mạng"],
            ["firewall", "/ˈfaɪəwɔːl/", "tường lửa"],
            ["driver", "/ˈdraɪvə/", "trình điều khiển"],
            ["network path", "/ˈnetwɜːk ˌpɑːθ/", "đường dẫn mạng"]
          ] } }
      ],
      tu: [["resource", "/rɪˈzɔːs/", "tài nguyên"], ["permission", "/pəˈmɪʃn/", "quyền truy cập"]],
      giang: [["Resource: stress on the second syllable, re-SOURCE.", "Resource: nhấn âm tiết thứ hai."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Văn phòng 5 máy tính", en: "An office with 5 computers" },
      khoi: [
        { cot: [
          [{ p: { vi: "Một văn phòng có 5 nhân viên, mỗi người một máy tính nối chung một mạng cục bộ.", en: "An office has 5 staff, each with a computer on the same LAN." } },
          { so: [
            { vi: "Có cần mua 5 máy in không?", en: "Do they need to buy 5 printers?" },
            { vi: "Muốn mọi người cùng xem một thư mục tài liệu chung thì có cách nào thay cho chép qua USB?", en: "How can everyone see one shared folder without copying by USB?" }
          ] }],
          [{ hoi: { cau: { vi: "Cách nào tiết kiệm nhất?", en: "Which way saves the most?" }, chon: [{ vi: "Mỗi người một máy in, chép tài liệu qua USB", en: "A printer each and copying by USB" }, { vi: "Chia sẻ một máy in và một thư mục chung trên mạng", en: "Sharing one printer and one folder on the network" }, { vi: "In hết ra giấy rồi chuyền tay", en: "Print everything and pass it round" }], dung: 1, giai: { vi: "Tiết kiệm chi phí, thời gian; dữ liệu chỉ có một bản nên không bị lệch nhau.", en: "It saves money and time; there is only one copy of the data, so versions never differ." } } }]
        ] }
      ],
      giang: [["One printer, one folder, many users: that is resource sharing.", "Một máy in, một thư mục, nhiều người dùng: đó là chia sẻ tài nguyên."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["share", "chia sẻ"],
          ["resource", "tài nguyên"],
          ["permission", "quyền truy cập"],
          ["read-only", "chỉ đọc"],
          ["firewall", "tường lửa"],
          ["driver", "trình điều khiển"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Chuẩn bị", en: "Period 1 · 1. Preparation" },
      tieu: { vi: "Tài nguyên mạng và điều kiện chia sẻ", en: "Network resources and conditions for sharing" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Tài nguyên mạng:** thư mục, tệp, ổ đĩa, máy in, máy quét… mà một máy cho máy khác dùng chung. Muốn chia sẻ cần:", en: "**Network resources:** folders, files, drives, printers, scanners… that one computer lets others use. To share, you need:" } },
          { so: [
            { vi: "Các máy cùng một mạng cục bộ (cùng switch hoặc cùng điểm truy cập Wi-Fi) và nhìn thấy nhau.", en: "Computers on the same LAN (same switch or Wi-Fi access point) that can see each other." },
            { vi: "Máy chia sẻ bật chức năng chia sẻ, cấp quyền (chỉ đọc, đọc/ghi…).", en: "The sharing computer turns sharing on and gives permissions (read-only, read/write…)." },
            { vi: "Máy dùng chung biết tên máy hoặc địa chỉ IP của máy chia sẻ.", en: "The other computers know the sharing computer's name or IP address." }
          ] },
          { p: { vi: "Trong bài: máy chia sẻ là MAY_1; máy dùng chung là MAY_2, MAY_3. Xem tên máy: Settings → System → About (Device name).", en: "In this lesson the sharing computer is MAY_1; the others are MAY_2 and MAY_3. Find the name: Settings → System → About (Device name)." } }],
          [{ hinh: "tin12-bai05/tin12-h05-1.svg", alt: "Chia sẻ thư mục và máy in trong mạng cục bộ", chu: { vi: "Hình 5.1. Chia sẻ thư mục và máy in trong mạng cục bộ", en: "Figure 5.1. Sharing a folder and a printer in a LAN" } }]
        ] }
      ],
      giang: [["First, find your computer's name. Your partner needs it.", "Trước hết, tìm tên máy của em. Bạn cùng cặp cần biết tên đó."]],
      lenh: [["Open Settings, System, About and write down your device name.", "Mở Settings, System, About và ghi lại tên máy."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Nhiệm vụ 1 · a) Bật phát hiện mạng", en: "Period 1 · 2. Task 1 · a) Turning on network discovery" },
      tieu: { vi: "Bật phát hiện mạng và chia sẻ tệp, máy in (làm trên các máy)", en: "Turn on network discovery and file and printer sharing (on every computer)" },
      khoi: [
        { so: [
          { vi: "Đặt mạng là **Private**: Settings → Network & Internet → chọn kết nối (Ethernet hoặc Wi-Fi) → Network profile type → Private. Mạng **Public** mặc định chặn các máy nhìn thấy nhau.", en: "Set the network to **Private**: Settings → Network & Internet → choose the connection (Ethernet or Wi-Fi) → Network profile type → Private. **Public** networks hide computers from each other by default." },
          { vi: "Mở Control Panel → Network and Internet → Network and Sharing Center → **Change advanced sharing settings** (Windows 11: Settings → Network & Internet → Advanced network settings → Advanced sharing settings).", en: "Open Control Panel → Network and Internet → Network and Sharing Center → **Change advanced sharing settings** (Windows 11: Settings → Network & Internet → Advanced network settings → Advanced sharing settings)." },
          { vi: "Mục Private: bật **Network discovery** và **File and printer sharing**.", en: "Under Private: turn on **Network discovery** and **File and printer sharing**." },
          { vi: "Mục All networks: có thể bật Public folder sharing; trong phòng máy có thể tắt Password protected sharing. Nháy Save changes (nếu có).", en: "Under All networks: you may turn on Public folder sharing; in the lab you may turn off Password protected sharing. Click Save changes (if shown)." }
        ] },
        { p: { vi: "Vẫn không thấy MAY_1? SGK hướng dẫn **tạm** tắt tường lửa của mạng Private (Windows Security → Firewall & network protection). Làm xong **phải bật lại**.", en: "Still cannot see MAY_1? The textbook suggests **temporarily** turning off the Private network firewall (Windows Security → Firewall & network protection). **Turn it back on** afterwards." } }
      ],
      giang: [["Private means a trusted network like home or school. Public means a café or airport.", "Private là mạng tin cậy như ở nhà, ở trường. Public là quán cà phê, sân bay."]],
      hoiGV: [["Why does Windows hide computers on a Public network?", "Vì sao Windows ẩn các máy trên mạng Public?", "Để bảo vệ máy khi dùng mạng lạ, đông người."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · b) Chia sẻ thư mục ChiaSe12A", en: "Period 1 · b) Sharing the ChiaSe12A folder" },
      tieu: { vi: "Chia sẻ thư mục (làm trên MAY_1)", en: "Sharing a folder (on MAY_1)" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Chuột phải thư mục ChiaSe12A → **Properties** → thẻ **Sharing** → **Share…**", en: "Right-click ChiaSe12A → **Properties** → **Sharing** tab → **Share…**" },
            { vi: "Trong Network access chọn **Everyone** → **Add**.", en: "In Network access choose **Everyone** → **Add**." },
            { vi: "Cột Permission Level: chọn mức quyền.", en: "In the Permission Level column, choose a level." },
            { vi: "Nháy **Share**; Windows cho biết đường dẫn mạng, ví dụ \\\\MAY_1\\ChiaSe12A → **Done**.", en: "Click **Share**; Windows shows the network path, e.g. \\\\MAY_1\\ChiaSe12A → **Done**." }
          ] },
          { p: { vi: "Cách khác: Advanced Sharing… → Share this folder → Permissions (Read, Change, Full Control). Chia sẻ cả ổ đĩa phải dùng cách này.", en: "Another way: Advanced Sharing… → Share this folder → Permissions (Read, Change, Full Control). Sharing a whole drive needs this way." } }],
          [{ bang: {
            dau: [{ vi: "Mức quyền", en: "Level" }, { vi: "Người ở máy khác được", en: "Users on other computers can" }],
            hang: [
              [{ vi: "Read (chỉ đọc)", en: "Read" }, { vi: "mở, xem, sao chép về máy; không sửa, xoá, thêm", en: "open, view, copy; not edit, delete or add" }],
              [{ vi: "Read/Write (đọc/ghi)", en: "Read/Write" }, { vi: "xem, sửa, thêm, xoá tệp", en: "view, edit, add and delete files" }],
              ["Remove", { vi: "gỡ người dùng khỏi danh sách chia sẻ", en: "remove the user from the share list" }]
            ] } },
          { hinh: "tin12-bai05/tin12-h05-2.svg", alt: "Thêm Everyone và chọn mức quyền", chu: { vi: "Hình 5.2. Thêm Everyone và chọn mức quyền", en: "Figure 5.2. Adding Everyone and choosing a permission level" } }]
        ] }
      ],
      giang: [["Start with Read. Change to Read/Write only when your partner must edit.", "Bắt đầu bằng Read. Chỉ đổi sang Read/Write khi bạn cần sửa."]],
      lenh: [["MAY_1: share ChiaSe12A with Everyone, Read.", "MAY_1: chia sẻ ChiaSe12A cho Everyone, quyền Read."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · c), d) Truy cập và dừng chia sẻ", en: "Period 1 · c), d) Opening and stopping a share" },
      tieu: { vi: "Truy cập từ MAY_2, kiểm tra quyền, dừng chia sẻ", en: "Open it from MAY_2, test the permission, stop sharing" },
      khoi: [
        { cot: [
          [{ p: { vi: "**c) Trên MAY_2**", en: "**c) On MAY_2**" } },
          { so: [
            { vi: "File Explorer → **Network** → nháy đúp MAY_1 → nháy đúp ChiaSe12A.", en: "File Explorer → **Network** → double-click MAY_1 → double-click ChiaSe12A." },
            { vi: "Hoặc gõ \\\\MAY_1\\ChiaSe12A (hay \\\\192.168.1.10) vào thanh địa chỉ hoặc hộp Run (Windows + R).", en: "Or type \\\\MAY_1\\ChiaSe12A (or \\\\192.168.1.10) in the address bar or the Run box (Windows + R)." },
            { vi: "Quyền Read: mở được nhưng lưu đè, tạo tệp bị báo không có quyền. Đổi sang Read/Write rồi thử lại.", en: "Read: files open, but saving or creating files is refused. Change to Read/Write and try again." }
          ] }],
          [{ p: { vi: "**d) Dừng chia sẻ (trên MAY_1)**", en: "**d) Stop sharing (on MAY_1)**" } },
          { ds: [
            { vi: "Properties → Sharing → Advanced Sharing… → bỏ đánh dấu **Share this folder** → OK.", en: "Properties → Sharing → Advanced Sharing… → untick **Share this folder** → OK." },
            { vi: "Hoặc chuột phải → **Give access to** (Windows 11: Show more options → Give access to) → **Remove access**.", en: "Or right-click → **Give access to** (Windows 11: Show more options → Give access to) → **Remove access**." }
          ] },
          { p: { vi: "Sau đó MAY_2 không mở được thư mục nữa.", en: "After that, MAY_2 can no longer open the folder." } }]
        ] }
      ],
      giang: [["Record each result: open, edit, new file. Then swap roles.", "Ghi lại từng kết quả: mở, sửa, tạo tệp. Sau đó đổi vai."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Mạng để chế độ Public thì các máy mặc định không nhìn thấy nhau.", en: "On a Public network, computers cannot see each other by default.", dung: true },
          { vi: "Với quyền Read, người ở máy khác xoá được tệp.", en: "With Read permission, users on other computers can delete files.", dung: false, giai: { vi: "Read chỉ cho mở, xem, sao chép.", en: "Read only allows opening, viewing and copying." } },
          { vi: "Đường dẫn mạng bắt đầu bằng hai dấu gạch ngược \\\\.", en: "A network path starts with two backslashes \\\\.", dung: true },
          { vi: "Muốn chia sẻ thư mục trong LAN phải có Internet.", en: "Sharing a folder in a LAN needs the Internet.", dung: false, giai: { vi: "LAN không có Internet vẫn chia sẻ được.", en: "A LAN without Internet can still share." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { them: true, phut: 6,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Mô phỏng: quyền chỉ đọc và đọc/ghi (Python)", en: "Simulation: read-only and read/write permissions (Python)" },
      khoi: [
        { so: [
          { vi: "Thư mục \\\\MAY_1\\ChiaSe12A có baocao.txt, lich.txt. Gõ mức quyền (read, readwrite, none), dấu chấm phẩy, rồi các việc MAY_2 làm, cách nhau dấu phẩy: open, edit, new, delete + tên tệp.", en: "The folder \\\\MAY_1\\ChiaSe12A holds baocao.txt and lich.txt. Type the permission (read, readwrite, none), a semicolon, then MAY_2's actions separated by commas: open, edit, new, delete + file name." },
          { vi: "So kết quả với những gì em thấy trên máy thật.", en: "Compare the results with what you saw on the real computers." }
        ] },
        { py: "tep = {\"baocao.txt\": \"Class 12A report\", \"lich.txt\": \"Test on Friday\"}\nvao = input(\"Permission (read / readwrite / none); actions: \").split(\";\")\nquyen = vao[0].strip().lower().replace(\"/\", \"\").replace(\" \", \"\")\nif quyen not in (\"read\", \"readwrite\", \"none\"):\n    print(\"Unknown permission, using read.\")\n    quyen = \"read\"\nprint(f\"\\\\\\\\MAY_1\\\\ChiaSe12A shared with Everyone: {quyen}\")\nviec = vao[1].split(\",\") if len(vao) > 1 else []\nfor v in viec:\n    p = v.split()\n    if len(p) != 2 or p[0].lower() not in (\"open\", \"edit\", \"new\", \"delete\"):\n        if v.strip():\n            print(\"Skipped (use open/edit/new/delete + file):\", v.strip())\n        continue\n    lam, ten = p[0].lower(), p[1]\n    if quyen == \"none\":\n        print(f\"{lam} {ten}: cannot reach the folder (not shared)\")\n    elif lam == \"open\":\n        print(f\"open {ten}: \" + (tep[ten] if ten in tep else \"file not found\"))\n    elif quyen == \"read\":\n        print(f\"{lam} {ten}: Access denied - you need write permission\")\n    elif lam == \"new\":\n        tep[ten] = \"(new file)\"\n        print(f\"new {ten}: created\")\n    elif ten not in tep:\n        print(f\"{lam} {ten}: file not found\")\n    elif lam == \"edit\":\n        tep[ten] += \" (edited by MAY_2)\"\n        print(f\"edit {ten}: saved\")\n    else:\n        del tep[ten]\n        print(f\"delete {ten}: deleted\")\nprint(\"Files now on MAY_1:\", \", \".join(sorted(tep)) or \"(none)\")", vao: "read; open baocao.txt, edit baocao.txt, new ghichu.txt" },
        { hoi: { cau: { vi: "Thầy chia sẻ thư mục đề kiểm tra cho cả lớp xem. Nên chọn quyền nào?", en: "The teacher shares a folder of tests for the class to read. Which permission?" }, chon: [{ vi: "Read", en: "Read" }, { vi: "Read/Write", en: "Read/Write" }, { vi: "Không quan trọng", en: "It does not matter" }], dung: 0, giai: { vi: "HS chỉ cần xem; quyền ghi có thể làm mất hoặc sửa đề.", en: "Ss only need to read; write permission could let files be changed or deleted." } } }
      ],
      giang: [["Try readwrite and delete a file. Is it gone for everyone?", "Thử readwrite rồi xoá một tệp. Tệp có mất với mọi người không?"]],
      lenh: [["Find the permission that lets you create ghichu.txt.", "Tìm mức quyền cho phép tạo ghichu.txt."]]
    },
    /* 13 */ { phut: 7,
      hd: { vi: "Tiết 2 · 3. Nhiệm vụ 2. Chia sẻ máy in", en: "Period 2 · 3. Task 2. Sharing a printer" },
      tieu: { vi: "Chia sẻ máy in và kết nối tới máy in chia sẻ", en: "Sharing a printer and connecting to it" },
      khoi: [
        { cot: [
          [{ p: { vi: "**a) Trên MAY_1** (máy in đã nối USB, in được)", en: "**a) On MAY_1** (USB printer installed and working)" } },
          { so: [
            { vi: "Control Panel → Hardware and Sound → **Devices and Printers**; chuột phải máy in → **Printer properties**.", en: "Control Panel → Hardware and Sound → **Devices and Printers**; right-click the printer → **Printer properties**." },
            { vi: "Thẻ Sharing → đánh dấu **Share this printer**, đặt Share name (ví dụ MayIn_P1) → OK.", en: "Sharing tab → tick **Share this printer**, set the Share name (e.g. MayIn_P1) → OK." }
          ] },
          { p: { vi: "**b) Trên MAY_2**", en: "**b) On MAY_2**" } },
          { so: [
            { vi: "Settings → Bluetooth & devices (Windows 10: Devices) → **Printers & scanners** → **Add device**.", en: "Settings → Bluetooth & devices (Windows 10: Devices) → **Printers & scanners** → **Add device**." },
            { vi: "Không thấy: **The printer that I want isn't listed** → Select a shared printer by name → Browse… (hoặc gõ \\\\MAY_1\\MayIn_P1) → Next.", en: "Not listed: **The printer that I want isn't listed** → Select a shared printer by name → Browse… (or type \\\\MAY_1\\MayIn_P1) → Next." },
            { vi: "Windows tự cài **driver** từ MAY_1 → Print a test page → Finish.", en: "Windows installs the **driver** from MAY_1 → Print a test page → Finish." }
          ] }],
          [{ hinh: "tin12-bai05/tin12-h05-3.svg", alt: "Chia sẻ máy in và kết nối tới máy in chia sẻ", chu: { vi: "Hình 5.3. Chia sẻ máy in và kết nối tới máy in chia sẻ", en: "Figure 5.3. Sharing a printer and connecting to it" } },
          { p: { vi: "MAY_1 phải đang bật và máy in nối với MAY_1. Máy in có cổng LAN, Wi-Fi thì nối thẳng vào mạng, thêm theo địa chỉ IP của máy in.", en: "MAY_1 must be on and the printer connected to it. Printers with LAN or Wi-Fi can join the network directly and be added by their IP address." } }]
        ] }
      ],
      giang: [["Print one test page only, to save paper.", "Chỉ in một trang thử để tiết kiệm giấy."]],
      hoiGV: [["What are the benefits of sharing a printer?", "Chia sẻ máy in có lợi ích gì?", "Tiết kiệm chi phí; in ngay từ máy mình; dễ quản lí, bảo trì; kiểm soát việc in."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Lỗi thường gặp · Common mistakes", en: "Period 2 · Common mistakes" },
      tieu: { vi: "Khi không chia sẻ được: kiểm tra gì?", en: "When sharing fails: what to check" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Mạng để **Public** hoặc chưa bật Network discovery: mục Network không hiện máy khác.", en: "Network set to **Public** or discovery off: no other computers in Network." },
            { vi: "Chỉ thêm Everyone mà quên nháy **Share**: thư mục chưa được chia sẻ.", en: "Added Everyone but forgot to click **Share**: the folder is not shared." },
            { vi: "Cấp Read/Write cho Everyone với thư mục quan trọng: ai cũng xoá được dữ liệu.", en: "Read/Write for Everyone on an important folder: anyone can delete data." },
            { vi: "Tắt tường lửa để thử rồi quên bật lại: máy dễ bị tấn công.", en: "Turned off the firewall to test and forgot to turn it back on: the computer is exposed." },
            { vi: "Gõ // thay cho \\\\: đường dẫn mạng dùng hai dấu gạch ngược.", en: "Typed // instead of \\\\: network paths use two backslashes." }
          ] }],
          [{ hoi: { cau: { vi: "Điều kiện nào cần thiết để một máy trong LAN dùng được thư mục trên máy khác?", en: "Which condition is needed for a computer in a LAN to use a folder on another computer?" }, chon: [{ vi: "Hai máy cùng hãng", en: "Both computers are the same brand" }, { vi: "Hai người kết bạn trên mạng xã hội", en: "The users are friends on social media" }, { vi: "Trả phí cho nhà cung cấp Internet", en: "Paying the Internet provider" }, { vi: "Máy có thư mục chia sẻ và cấp quyền truy cập", en: "The owner shares the folder and gives permission" }], dung: 3, giai: { vi: "Chia sẻ trong LAN là thiết lập kĩ thuật bên trong mạng.", en: "LAN sharing is a technical setting inside the network." } } }]
        ] }
      ],
      giang: [["Check the easy things first: Private network, discovery, the Share button.", "Kiểm tra điều đơn giản trước: mạng Private, phát hiện mạng, nút Share."]]
    },
    /* 15 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Kiểm tra đường dẫn mạng (Python)", en: "Checking network paths (Python)" },
      khoi: [
        { so: [
          { vi: "Mạng giả định: MAY_1 (192.168.1.10) chia sẻ ChiaSe12A, MayIn_P1; MAY_3 (192.168.1.12) chia sẻ TaiLieu.", en: "An imaginary network: MAY_1 (192.168.1.10) shares ChiaSe12A and MayIn_P1; MAY_3 (192.168.1.12) shares TaiLieu." },
          { vi: "Gõ một đường dẫn mạng; chương trình báo mở được hay lỗi gì. Thử cả đường dẫn sai như //MAY_1/ChiaSe12A.", en: "Type a network path; the program says whether it opens or what is wrong. Try wrong paths too, like //MAY_1/ChiaSe12A." }
        ] },
        { py: "mang = {\"MAY_1\": [\"ChiaSe12A\", \"MayIn_P1\"], \"MAY_3\": [\"TaiLieu\"]}\nip = {\"192.168.1.10\": \"MAY_1\", \"192.168.1.12\": \"MAY_3\"}\nduong = input(\"Network path: \").strip()\nif duong.startswith(\"//\"):\n    print(\"Wrong slashes: a network path uses two backslashes, e.g. \\\\\\\\MAY_1\\\\ChiaSe12A\")\nelif not duong.startswith(\"\\\\\\\\\"):\n    print(\"A network path must start with \\\\\\\\ (two backslashes).\")\nelse:\n    phan = [x for x in duong[2:].split(\"\\\\\") if x]\n    may = ip.get(phan[0], phan[0].upper()) if phan else \"\"\n    if may not in mang:\n        print(f\"Computer '{phan[0] if phan else ''}' not found. Check the name or IP, Private network, Network discovery.\")\n    elif len(phan) == 1:\n        print(f\"{may} shares:\", \", \".join(mang[may]))\n    else:\n        ten = {x.lower(): x for x in mang[may]}.get(phan[1].lower())\n        if ten:\n            print(f\"Opened {ten} on {may}\" + (\" (via IP)\" if phan[0] in ip else \"\"))\n        else:\n            print(f\"{may} has no share called '{phan[1]}'. Available:\", \", \".join(mang[may]))", vao: "\\\\MAY_1\\ChiaSe12A" },
        { hoi: { cau: { vi: "Đường dẫn nào mở thư mục TaiLieu trên MAY_3 bằng địa chỉ IP?", en: "Which path opens TaiLieu on MAY_3 by IP address?" }, chon: [{ vi: "//192.168.1.12/TaiLieu", en: "//192.168.1.12/TaiLieu" }, { vi: "\\\\192.168.1.12\\TaiLieu", en: "\\\\192.168.1.12\\TaiLieu" }, { vi: "192.168.1.12\\TaiLieu", en: "192.168.1.12\\TaiLieu" }], dung: 1, giai: { vi: "Hai dấu gạch ngược, tên máy hoặc IP, dấu gạch ngược, tên chia sẻ.", en: "Two backslashes, the computer name or IP, a backslash, the share name." } } }
      ],
      giang: [["Two backslashes, computer, backslash, share name.", "Hai gạch ngược, tên máy, gạch ngược, tên chia sẻ."]],
      lenh: [["Type \\\\MAY_1 alone. What does the program list?", "Gõ riêng \\\\MAY_1. Chương trình liệt kê gì?"]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Luyện tập theo nhóm và chia sẻ ổ đĩa chỉ đọc", en: "Group practice and sharing a drive as read-only" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập (hai máy A, B):**", en: "**Practice (computers A and B):**" } },
          { so: [
            { vi: "A chia sẻ thư mục (có thư mục con) cho B quyền chỉ đọc; B thử đọc, sửa.", en: "A shares a folder (with a subfolder) to B as read-only; B tries reading and editing." },
            { vi: "A đổi sang đọc/ghi; B thử lại. A dừng chia sẻ; B thử mở lại. Đổi vai.", en: "A changes to read/write; B tries again. A stops sharing; B tries to open it. Swap roles." },
            { vi: "Nhóm có máy in chia sẻ; nhóm kia kết nối, in thử.", en: "One group shares a printer; the other connects and prints a test page." }
          ] }],
          [{ p: { vi: "**Vận dụng:** chia sẻ ổ D: chỉ đọc", en: "**Application:** share drive D: as read-only" } },
          { so: [
            { vi: "Đăng nhập tài khoản quản trị; This PC → chuột phải ổ D: → Properties → Sharing → **Advanced Sharing…**", en: "Sign in as an administrator; This PC → right-click D: → Properties → Sharing → **Advanced Sharing…**" },
            { vi: "Share this folder, đặt tên O_D → **Permissions**: Everyone, chỉ Allow ở dòng Read → OK.", en: "Share this folder, name it O_D → **Permissions**: Everyone, Allow only Read → OK." },
            { vi: "Từ máy khác mở \\\\tên_máy\\O_D. Không chia sẻ ổ C:, không cấp quyền ghi cả ổ đĩa.", en: "Open \\\\computer\\O_D from another computer. Never share C: or give write access to a whole drive." }
          ] }]
        ] }
      ],
      giang: [["When you finish, stop every share and turn the firewall back on.", "Làm xong, hãy dừng mọi chia sẻ và bật lại tường lửa."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể ba thiết lập cần bật trước khi chia sẻ.", en: "Name three settings to turn on before sharing." }, dap: { vi: "Mạng Private, Network discovery, File and printer sharing.", en: "A Private network, network discovery, file and printer sharing." } },
          { cau: { vi: "Quyền Read cho phép làm gì?", en: "What does Read allow?" }, dap: { vi: "Mở, xem, sao chép tệp; không sửa, xoá, thêm.", en: "Open, view and copy files; no editing, deleting or adding." } },
          { cau: { vi: "Đường dẫn nào đúng?", en: "Which path is correct?" }, chon: [{ vi: "\\\\MAY_1\\ChiaSe12A", en: "\\\\MAY_1\\ChiaSe12A" }, { vi: "//MAY_1/ChiaSe12A", en: "//MAY_1/ChiaSe12A" }, { vi: "MAY_1:ChiaSe12A", en: "MAY_1:ChiaSe12A" }], dung: 0, dap: { vi: "\\\\MAY_1\\ChiaSe12A.", en: "\\\\MAY_1\\ChiaSe12A." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Vì sao MAY_2 không in được khi MAY_1 tắt?", en: "Why can't MAY_2 print when MAY_1 is off?" }, dap: { vi: "Máy in nối với MAY_1; lệnh in đi qua MAY_1.", en: "The printer is attached to MAY_1; print jobs go through MAY_1." } },
          { cau: { vi: "Sau khi tạm tắt tường lửa để thực hành, phải làm gì?", en: "After turning off the firewall for practice, what must you do?" }, dap: { vi: "Bật lại tường lửa.", en: "Turn it back on." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "SHARE", hang: [
          { dap: "DISCOVERY", vt: 2, goiY: { vi: "Network … – phát hiện mạng.", en: "Network … lets computers see each other." } },
          { dap: "PATH", vt: 3, goiY: { vi: "Network … – đường dẫn mạng.", en: "Network … like \\\\MAY_1\\ChiaSe12A." } },
          { dap: "READ", vt: 2, goiY: { vi: "Mức quyền chỉ đọc.", en: "The view-only permission level." } },
          { dap: "PRINTER", vt: 1, goiY: { vi: "Thiết bị in được chia sẻ trong Nhiệm vụ 2.", en: "The device shared in Task 2." } },
          { dap: "PRIVATE", vt: 6, goiY: { vi: "Chế độ mạng riêng cần đặt trước khi chia sẻ.", en: "The network profile to choose before sharing." } }
        ], loiKet: { vi: "SHARE – chia sẻ tài nguyên để tiết kiệm và làm việc cùng nhau.", en: "SHARE – share resources to save money and work together." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Chuẩn bị: cùng LAN, mạng Private, bật Network discovery và File and printer sharing.", en: "Preparation: same LAN, Private network, network discovery and file and printer sharing on." },
          { vi: "Chia sẻ thư mục: chuột phải → Properties → Sharing → Share… → Everyone → Add → Read hoặc Read/Write → Share → Done; truy cập \\\\tên_máy\\tên_chia_sẻ.", en: "Share a folder: right-click → Properties → Sharing → Share… → Everyone → Add → Read or Read/Write → Share → Done; open \\\\computer\\share." },
          { vi: "Chia sẻ máy in: Printer properties → Sharing → Share this printer; dùng: Printers & scanners → Add device → Select a shared printer by name.", en: "Share a printer: Printer properties → Sharing → Share this printer; use it: Printers & scanners → Add device → Select a shared printer by name." }
        ] },
        { so: [
          { vi: "Ghi lại các bước chia sẻ ổ đĩa chỉ đọc; hoàn thành Worksheet 5.", en: "Write down the steps to share a drive as read-only; finish Worksheet 5." },
          { vi: "Làm đề luyện tập Bài 5 trên Góc Lý Tin.", en: "Do the Lesson 5 practice test on Goc Ly Tin." },
          { vi: "Chuẩn bị Bài 6. Giao tiếp và ứng xử trong không gian mạng.", en: "Prepare for Lesson 6. Communication and behaviour in cyberspace." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 6. Giao tiếp và ứng xử trong không gian mạng.", en: "See you in Lesson 6. Communication and behaviour in cyberspace." } }],
      giang: [["Thank you, everyone. Please stop all shares before you leave.", "Cảm ơn cả lớp. Hãy dừng mọi chia sẻ trước khi về."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["How can five staff use one printer without carrying files on USB sticks?", "Làm sao 5 nhân viên dùng chung một máy in mà không phải chép tệp qua USB?", "Share the printer and folders on the LAN (chia sẻ máy in, thư mục trong mạng LAN)."]], "m": "Để HS nêu cách làm thủ công trước, rồi dẫn sang chia sẻ tài nguyên mạng."}, "7": {"g": [["Network resources are things we can share, such as folders, files and printers.", "Tài nguyên mạng là những thứ dùng chung được như thư mục, tệp, máy in."], ["Computers must be on the same LAN and the network must be set to Private.", "Các máy phải cùng mạng LAN và mạng phải đặt là Private."]], "t": [["resource", "/rɪˈsɔːs/", "tài nguyên"], ["permission", "/pəˈmɪʃn/", "quyền truy cập"]]}, "8": {"l": [["Open Settings and set your network to Private.", "Mở Settings và đặt mạng của em là Private."]], "t": [["network discovery", "/ˈnetwɜːk dɪˈskʌvəri/", "phát hiện mạng"]], "m": "Làm mẫu trên máy chiếu; nếu phòng máy khoá quyền quản trị, chỉ trình chiếu các bước."}, "9": {"g": [["Right-click the folder, choose Properties, then the Sharing tab.", "Nháy phải thư mục, chọn Properties, rồi thẻ Sharing."]], "q": [["Which permission lets others change your files?", "Quyền nào cho người khác sửa tệp của em?", "Read/Write (đọc và ghi)."]], "t": [["read-only", "/ˌriːd ˈəʊnli/", "chỉ đọc"]], "m": "Khuyên HS mặc định chia sẻ quyền Read; chỉ cấp Read/Write khi thật cần."}, "10": {"l": [["Try to create a new file in the shared folder. What happens?", "Thử tạo tệp mới trong thư mục chia sẻ. Điều gì xảy ra?"]], "q": [["Why can't MAY_2 save a file in the folder?", "Vì sao MAY_2 không lưu được tệp vào thư mục?", "The permission is Read only (chỉ có quyền đọc)."]], "m": "Nhắc HS dừng chia sẻ sau khi thực hành để giữ an toàn dữ liệu."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"q": [["With Read permission, can you delete baocao.txt?", "Với quyền Read, em xoá được baocao.txt không?", "No (không)."]], "m": "Cho HS đoán kết quả trước rồi mới chạy chương trình."}, "13": {"g": [["Only the computer with the printer needs the printer's driver from the maker.", "Chỉ máy nối máy in cần trình điều khiển của hãng."]], "t": [["printer", "/ˈprɪntə/", "máy in"], ["driver", "/ˈdraɪvə/", "trình điều khiển"]]}, "14": {"q": [["Other computers cannot see MAY_1 in Network. What do you check first?", "Các máy khác không thấy MAY_1 trong Network. Em kiểm tra gì trước?", "Whether the network is Private and discovery is on (mạng Private, bật discovery)."]], "t": [["troubleshoot", "/ˈtrʌblʃuːt/", "khắc phục sự cố"]], "m": "Cho HS đóng vai: một bạn kể lỗi bằng tiếng Anh, một bạn hỏi lại và gợi ý cách sửa."}, "15": {"t": [["network path", "/ˈnetwɜːk pɑːθ/", "đường dẫn mạng"]], "m": "Chỉ cho HS dạng đường dẫn \\\\MAY_1\\ChiaSe12A và cách gõ vào thanh địa chỉ File Explorer."}, "16": {"l": [["Work in pairs: computer A shares, computer B tests.", "Làm theo cặp: máy A chia sẻ, máy B kiểm tra."]], "m": "Đi vòng kiểm tra mỗi cặp đã dừng chia sẻ trước khi rời phòng máy."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What must you do before sharing a folder?", "Phải làm gì trước khi chia sẻ thư mục?", "Same LAN, Private network, turn on discovery and file and printer sharing."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
