/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng)
   Bài 2. Thực hành sử dụng hệ điều hành · 2 tiết (90 phút) · tuần 1–2 theo kế hoạch giáo dục
   Nguồn: SGK Tin học 11 tr.10–14 (qua trang tóm tắt tin-hoc/tin11-bai02.html, đã cập nhật Windows 11 theo trang hỗ trợ
   Microsoft, Android/iOS theo trang trợ giúp Google, Apple); năng lực số 1.1.NC1c, AI 11.C3.MR2 theo PPCT của tổ.
   Chưa đối chiếu với tệp PowerPoint Bài 2 (không tìm thấy trên Drive). Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: cách mô tả mã AI 11.C3.MR2 ở slide 3 (soạn theo ý “dùng tính năng AI của hệ điều hành”, chưa đối chiếu nguyên văn).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai02/. */
window.BAI_GIANG = {
  ma: "tin11-bai02",
  tieuDe: { vi: "Bài 2. Thực hành sử dụng hệ điều hành", en: "Lesson 2. Practice: using an operating system" },
  tomTat: "../tin-hoc/tin11-bai02.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tuần 1–2 theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Phòng máy tính chạy Windows (nếu có máy Ubuntu thì dùng thêm); bài giảng song ngữ này.", en: "A computer lab with Windows (and Ubuntu if available); this bilingual slideshow." },
        { vi: "Một điện thoại Android hoặc iPhone để làm mẫu tiện ích di động.", en: "An Android phone or an iPhone to model the mobile utilities." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 2 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 2 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Điện thoại của nhóm (nếu nhà trường cho phép) cho Nhiệm vụ 3.", en: "A group phone (if the school allows it) for Task 3." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, các lệnh tiếng Anh trên giao diện (New, Rename, Cut, Paste…) và một phần Worksheet 2. Lớp mới làm quen: Mức 1 – chỉ đọc đúng tên lệnh và mẫu câu “Right-click the folder and choose Rename”. Lớp khá: Mức 3 – học sinh hướng dẫn bạn bằng tiếng Anh các bước hợp mảnh đĩa. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, the English command names on screen (New, Rename, Cut, Paste…) and part of Worksheet 2. New classes: Level 1 – only reading the command names and the frame “Right-click the folder and choose Rename”. Stronger classes: Level 3 – students guide a partner through the defragmenting steps in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 2 và tên lệnh trên giao diện Windows 11 (tài liệu tập huấn của Bộ chưa có bảng từ riêng cho bài này); phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "desktop", am: "/ˈdesktɒp/", nghia: "màn hình nền", cau: "Icons of files, folders and apps appear on the desktop." },
        { tu: "taskbar", am: "/ˈtɑːskbɑː(r)/", nghia: "thanh công việc", cau: "Pin the apps you use most to the taskbar." },
        { tu: "folder", am: "/ˈfəʊldə(r)/", nghia: "thư mục", cau: "Create a new folder for each subject." },
        { tu: "right-click", am: "/ˌraɪt ˈklɪk/", nghia: "nháy nút phải chuột", cau: "Right-click a file to see the commands you can use with it." },
        { tu: "utility", am: "/juːˈtɪləti/", nghia: "tiện ích", cau: "Disk check is a utility that comes with the operating system." },
        { tu: "fragmented", am: "/fræɡˈmentɪd/", nghia: "bị phân mảnh", cau: "A fragmented file is stored in clusters on different tracks." },
        { tu: "defragment", am: "/ˌdiːfræɡˈment/", nghia: "hợp mảnh", cau: "Defragmenting a hard disk makes it read files faster." },
        { tu: "contacts", am: "/ˈkɒntækts/", nghia: "danh bạ", cau: "You can add, edit, share and delete people in your contacts." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Hướng dẫn thao tác", en: "Giving instructions" }, mau: ["Right-click the folder and choose Rename.", "Open File Explorer, then click New and choose Folder."] },
          { chucNang: { vi: "Phân biệt hai thao tác", en: "Telling two actions apart" }, mau: ["Copy makes a second copy, but Cut moves the file.", "A single click selects an icon, whereas a double-click opens it."] },
          { chucNang: { vi: "Giải thích nguyên nhân – kết quả", en: "Explaining cause and effect" }, mau: ["When a file is fragmented, the head has to move more, so reading takes longer.", "Defragmenting puts the clusters of a file together."] }
        ],
        through: { vi: "Học sinh đọc và làm theo tên lệnh tiếng Anh trên giao diện, hướng dẫn bạn cùng cặp bằng mẫu câu ra lệnh, đọc kết quả chương trình Python (Before, After, jumps) và đặt tên thư mục, báo thức bằng tiếng Anh.", en: "Ss read and follow the English command names on screen, guide their partners with instruction frames, read the Python output (Before, After, jumps) and name folders and alarms in English." }
      },
      c4: {
        content: { vi: "Giao diện hệ điều hành; quản lí tệp và thư mục; tiện ích kiểm tra đĩa và hợp mảnh; tiện ích danh bạ, đồng hồ, quản lí ứng dụng trên thiết bị di động.", en: "The OS interface; managing files and folders; the disk check and defragment utilities; contacts, clock and app management on mobile devices." },
        communication: { vi: "Dùng mẫu câu ra lệnh và so sánh ở mục b khi làm việc theo cặp và báo cáo.", en: "Use the instruction and comparison frames in b) during pair work and reports." },
        cognition: { vi: "So sánh Windows – Ubuntu, Cut – Copy; giải thích vì sao phân mảnh làm chậm đĩa; suy luận vì sao không hợp mảnh ổ SSD.", en: "Compare Windows with Ubuntu and Cut with Copy; explain why fragmentation slows a disk; reason why SSDs are not defragmented." },
        culture: { vi: "Sắp xếp tệp ngăn nắp; xoá ứng dụng không cần thiết; tôn trọng thông tin cá nhân khi chia sẻ danh bạ.", en: "Keeping files tidy; removing unneeded apps; respecting personal data when sharing contacts." }
      },
      phieu: {
        tomTat: [
          "Windows and Ubuntu both have a GUI: icons with names, application windows, a status bar and a place for quick access (taskbar, Start button, the left dock in Ubuntu).",
          "In File Explorer you can create (New → Folder), rename, delete, move (Cut → Paste) and copy (Copy → Paste) files and folders. A double-click opens an item; a right-click shows its commands.",
          "A hard disk stores data on tracks divided into sectors (512 bytes); data is read and written in clusters. A fragmented file is slow to read. Check disk fixes disk errors; Optimize (defragment) puts the clusters of each file together.",
          "Mobile utilities: contacts (add, edit, share, delete), the clock (alarms, timer, stopwatch) and app management (uninstall unneeded apps)."
        ],
        viDu: {
          de: "Describe the steps to defragment drive D: in Windows.",
          buoc: [
            "Step 1 – Open File Explorer, right-click drive D: and choose Properties.",
            "Step 2 – In the Properties window, open the Tools tab.",
            "Step 3 – Click Optimize, choose drive D: and click Optimize again (use Check to fix disk errors)."
          ]
        },
        cau: [
          { loai: "chon", de: "You want to move a folder to another place. Which commands do you use?", chon: ["Copy, then Paste", "Cut, then Paste", "Rename", "Delete"], dung: 1, dap: "B. Cut, then Paste moves the folder; Copy leaves the old one in place." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["taskbar", "thanh công việc"], ["utility", "tiện ích"], ["defragment", "hợp mảnh"], ["contacts", "danh bạ"]], dap: "1 – thanh công việc; 2 – tiện ích; 3 – hợp mảnh; 4 – danh bạ." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "A single click on a desktop icon opens it.", dung: false }, { en: "Each sector of a hard disk stores 512 bytes.", dung: true }, { en: "Defragmenting is useful only for magnetic hard disks.", dung: true }, { en: "System apps on Android can always be uninstalled.", dung: false }], dap: "F – T – T – F." },
          { loai: "dien", de: "Fill in the blanks: To fix disk errors, open Properties → Tools and click ______. To put the clusters of each file together, click ______.", dap: "Check; Optimize." },
          { loai: "giaiThich", de: "Explain in one or two English sentences why a fragmented file takes longer to read.", dap: "Its clusters are on different tracks, so the read/write head has to move many times, and each move takes time." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Bài 2, tr.10–14; trang hỗ trợ Microsoft, Google, Apple."
      },
      danhGia: {
        vatLi: [
          { vi: "Thực hiện đúng tạo, đổi tên, xoá, di chuyển, sao chép thư mục và tệp.", en: "Creates, renames, deletes, moves and copies folders and files correctly." },
          { vi: "Nêu đúng các bước kiểm tra đĩa và hợp mảnh; giải thích được vì sao hợp mảnh làm đĩa nhanh hơn.", en: "Gives the steps to check and defragment a disk and explains why defragmenting speeds it up." },
          { vi: "Sử dụng được danh bạ, đồng hồ và quản lí ứng dụng trên điện thoại.", en: "Uses contacts, the clock and app management on a phone." }
        ],
        ngonNgu: [
          { vi: "Đọc đúng và hiểu tên lệnh: New, Rename, Cut, Copy, Paste, Delete, Properties, Optimize.", en: "Reads and understands the command names: New, Rename, Cut, Copy, Paste, Delete, Properties, Optimize." },
          { vi: "Hướng dẫn bạn bằng câu ra lệnh tiếng Anh.", en: "Guides a partner with English instructions." }
        ],
        exit: [
          { vi: "Viết một câu tiếng Anh phân biệt Cut và Copy.", en: "Write one English sentence about the difference between Cut and Copy." },
          { vi: "Ghi đường đi đến nút Optimize trong Windows.", en: "Write the path to the Optimize button in Windows." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: giao diện giống nhau ở đâu, ghép thao tác chuột", en: "Warm-up: what interfaces share, mouse actions" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu, năng lực số và AI; làm quen từ vựng; nhận ra điểm chung của giao diện các hệ điều hành.", en: "Know the objectives and digital/AI goals; meet the key words; notice what OS interfaces have in common." },
        noiDung: { vi: "Mục tiêu; NLS 1.1.NC1c, AI 11.C3.MR2; bảng 8 từ; câu hỏi điểm tương đồng; trò ghép thao tác chuột.", en: "Objectives; digital skill 1.1.NC1c and AI 11.C3.MR2; the 8-word list; the question on similarities; the mouse-action matching game." },
        sanPham: { vi: "Danh sách điểm tương đồng; kết quả ghép thẻ.", en: "A list of similarities; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài, mục tiêu (slide 1–3), đọc mẫu từ vựng (slide 4), nêu câu hỏi (slide 5) và luật ghép thẻ (slide 6).", en: "T introduces the lesson and objectives (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Listen and repeat after me.", "Nghe và nhắc lại theo thầy."], ["What do Windows, Ubuntu and your phone have in common?", "Windows, Ubuntu và điện thoại có điểm gì giống nhau?"]] },
          thucHien: { vi: "HS đọc từ, quan sát màn hình máy tính và điện thoại, chọn đáp án, chơi ghép thẻ.", en: "Ss read the words, look at the computer and phone screens, choose an answer and play the matching game.", noi: [["Work with your partner.", "Làm cùng bạn bên cạnh."]] },
          baoCao: { vi: "Hai cặp nêu điểm tương đồng; cặp nhanh nhất báo kết quả ghép thẻ.", en: "Two pairs give similarities; the fastest pair reports its matches.", noi: [["Tell us one thing they have in common.", "Nêu một điểm giống nhau."]] },
          ketLuan: { vi: "GV chốt: đều là giao diện đồ hoạ có biểu tượng, cửa sổ, thanh trạng thái; chuyển sang Nhiệm vụ 1.", en: "T concludes: they all have a GUI with icons, windows and a status bar; T moves to Task 1.", noi: [["Now let's practise on the computer.", "Giờ cùng thực hành trên máy."]] }
        } },
      { ten: { vi: "Nhiệm vụ 1: giao diện và quản lí tệp, thư mục", en: "Task 1: the interface and managing files and folders" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Sử dụng được giao diện và File Explorer để quản lí tệp, thư mục trên Windows (và Ubuntu).", en: "Use the interface and File Explorer to manage files and folders in Windows (and Ubuntu)." },
        noiDung: { vi: "Màn hình nền Windows, Ubuntu; File Explorer Windows 11 và bảng lệnh; tạo cây thư mục lớp; Cut và Copy; trình quản lí tệp Ubuntu.", en: "The Windows and Ubuntu desktops; File Explorer in Windows 11 and the command table; building a class folder tree; Cut and Copy; the Ubuntu file manager." },
        sanPham: { vi: "Cây thư mục Lop11 trên ổ D; đáp án trò Đúng/Sai.", en: "The Lop11 folder tree on drive D; true/false answers." },
        toChuc: {
          chuyenGiao: { vi: "GV chỉ các thành phần giao diện (slide 7), làm mẫu File Explorer (slide 8), giao nhiệm vụ tạo cây thư mục (slide 9).", en: "T points out the parts of the interface (slide 7), models File Explorer (slide 8) and sets the folder-tree task (slide 9).", noi: [["Open File Explorer: press Windows and E.", "Mở File Explorer: nhấn Windows + E."], ["Right-click the folder and choose Rename.", "Nháy nút phải chuột vào thư mục, chọn Rename."]] },
          thucHien: { vi: "HS thực hành theo cặp: một bạn đọc lệnh tiếng Anh, một bạn thao tác, rồi đổi vai.", en: "Ss work in pairs: one reads the English instructions, the other uses the mouse, then they swap.", noi: [["Now swap roles.", "Giờ đổi vai."]] },
          baoCao: { vi: "GV kiểm tra cây thư mục trên một vài máy; cả lớp chơi Đúng/Sai (slide 10) và trả lời câu hỏi Ubuntu (slide 11).", en: "T checks the folder trees on some computers; the class plays true/false (slide 10) and answers the Ubuntu question (slide 11).", noi: [["Show me your folder tree.", "Cho thầy xem cây thư mục của em."]] },
          ketLuan: { vi: "GV chốt các lệnh quản lí tệp, lỗi nhầm Cut – Copy và nháy một lần – nháy đúp.", en: "T sums up the file commands and the common mistakes: Cut vs Copy, single click vs double-click.", noi: [["Copy keeps the old file. Cut moves it.", "Copy giữ bản cũ, Cut di chuyển."]] }
        } },
      { ten: { vi: "Nhiệm vụ 2: kiểm tra đĩa và hợp mảnh", en: "Task 2: checking and defragmenting a disk" }, slide: [12, 14], tiet: 2,
        mucTieu: { vi: "Hiểu cách ghi dữ liệu trên đĩa cứng, hiện tượng phân mảnh; sử dụng tiện ích Check và Optimize.", en: "Understand how data is stored on a hard disk and what fragmentation is; use the Check and Optimize utilities." },
        noiDung: { vi: "Đường ghi, cung, liên cung; phân mảnh; mô phỏng Python đếm số lần đầu từ nhảy; các bước Properties → Tools → Check/Optimize; lưu ý ổ SSD.", en: "Tracks, sectors and clusters; fragmentation; a Python simulation counting head jumps; the steps Properties → Tools → Check/Optimize; a note on SSDs." },
        sanPham: { vi: "Kết quả mô phỏng trước và sau hợp mảnh; ảnh chụp cửa sổ Optimize trên máy.", en: "The simulation output before and after defragmenting; a screenshot of the Optimize window." },
        toChuc: {
          chuyenGiao: { vi: "GV giải thích Hình 2.6 (slide 12), giao chạy mô phỏng (slide 13), làm mẫu các bước (slide 14).", en: "T explains Figure 2.6 (slide 12), sets the simulation (slide 13) and models the steps (slide 14).", noi: [["Why does a fragmented file take longer to read?", "Vì sao tệp phân mảnh đọc lâu hơn?"]] },
          thucHien: { vi: "HS chạy chương trình, so sánh số lần nhảy; mở Optimize, chọn Analyze (không cần chạy Optimize đến hết nếu thiếu thời gian).", en: "Ss run the program and compare the jumps; they open Optimize and click Analyze (no need to finish Optimize if time is short).", noi: [["Click Analyze, not Optimize, for now.", "Bây giờ chỉ bấm Analyze, chưa bấm Optimize."]] },
          baoCao: { vi: "Một HS đọc kết quả Before/After; một HS nêu ổ đĩa của máy là HDD hay SSD.", en: "One student reads the Before/After output; another says whether the computer has an HDD or an SSD.", noi: [["Read your output, please.", "Đọc kết quả của em."]] },
          ketLuan: { vi: "GV chốt: Check sửa lỗi đĩa, Optimize hợp mảnh; hợp mảnh chỉ có tác dụng với đĩa từ.", en: "T concludes: Check fixes disk errors, Optimize defragments; defragmenting works only on magnetic disks.", noi: [["Defragmenting is only for hard disk drives.", "Hợp mảnh chỉ dành cho ổ đĩa từ."]] }
        } },
      { ten: { vi: "Nhiệm vụ 3: tiện ích trên thiết bị di động", en: "Task 3: utilities on mobile devices" }, slide: [15, 16], tiet: 2,
        mucTieu: { vi: "Sử dụng được danh bạ, đồng hồ, quản lí ứng dụng và trợ lí ảo trên điện thoại.", en: "Use contacts, the clock, app management and the virtual assistant on a phone." },
        noiDung: { vi: "Thêm, sửa, chia sẻ, xoá liên hệ; đặt báo thức một lần và hằng ngày; gỡ ứng dụng trên Android, iOS; ra lệnh bằng giọng nói tiếng Anh.", en: "Adding, editing, sharing and deleting a contact; one-time and daily alarms; uninstalling apps on Android and iOS; English voice commands." },
        sanPham: { vi: "Một liên hệ mẫu; báo thức có nhãn tiếng Anh; danh sách ứng dụng có thể gỡ.", en: "A sample contact; an alarm with an English label; a list of apps that could be removed." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu trên điện thoại (slide 15–16), nhắc không chia sẻ danh bạ thật của người khác.", en: "T models on a phone (slides 15–16) and reminds Ss not to share other people's real contacts.", noi: [["Set an alarm for six thirty every day.", "Đặt báo thức 6 giờ 30 hằng ngày."]] },
          thucHien: { vi: "Nhóm thực hành với liên hệ giả, đặt báo thức, thử lệnh giọng nói tiếng Anh.", en: "Groups practise with a fake contact, set an alarm and try an English voice command.", noi: [["Use a fake name and number.", "Dùng tên và số điện thoại giả."]] },
          baoCao: { vi: "Hai nhóm trình bày thao tác vừa làm bằng câu ra lệnh tiếng Anh.", en: "Two groups describe what they did with English instructions.", noi: [["Tell us your steps in English.", "Nói các bước bằng tiếng Anh."]] },
          ketLuan: { vi: "GV chốt các tiện ích cá nhân của hệ điều hành di động và việc xoá ứng dụng không cần thiết.", en: "T sums up the personal utilities of mobile OSs and removing unneeded apps.", noi: [["Remove apps you never use.", "Gỡ những ứng dụng không dùng đến."]] }
        } },
      { ten: { vi: "Luyện tập, củng cố và tổng kết", en: "Practice, review and summary" }, slide: [17, 20], tiet: 2,
        mucTieu: { vi: "Củng cố cả bài, giao nhiệm vụ về nhà.", en: "Consolidate the lesson and set homework." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ FOLDER; ghi nhớ; nhiệm vụ về nhà.", en: "A 6-box game; the FOLDER crossword; key points; homework." },
        sanPham: { vi: "Đáp án trò chơi; phiếu ra lớp.", en: "Game answers; exit tickets." },
        toChuc: {
          chuyenGiao: { vi: "GV tổ chức hộp quà (slide 17), ô chữ (slide 18), chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T runs the mystery boxes (slide 17) and the crossword (slide 18), then shows the key points and homework (slide 19).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm trả lời, giải ô chữ, làm phiếu ra lớp.", en: "Groups answer, solve the crossword and do the exit ticket.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm tìm ra từ khoá đọc to; hai HS đọc phiếu ra lớp.", en: "The group that finds the keyword reads it aloud; two Ss read their exit tickets.", noi: [["What is the keyword?", "Từ khoá là gì?"]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 3 (slide 20).", en: "T comments and asks Ss to prepare Lesson 3 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 1. Máy tính và xã hội tri thức", en: "Topic 1. Computers and the knowledge society" },
      tieu: { vi: "Bài 2. Thực hành sử dụng hệ điều hành", en: "Lesson 2. Practice: using an operating system" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng", en: "Informatics 11 · Applied Informatics" } },
        { p: { vi: "Thời lượng: 2 tiết thực hành · Tuần 1–2 (theo kế hoạch giáo dục)", en: "Time: 2 practice periods · Weeks 1–2 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today is a practice lesson.", "Chào cả lớp. Hôm nay là tiết thực hành."],
        ["Lesson 2: Practice: using an operating system.", "Bài 2: Thực hành sử dụng hệ điều hành."]
      ],
      lenh: [["Turn on your computers, please.", "Các em bật máy tính."], ["Sit in pairs, one computer for two students.", "Ngồi theo cặp, hai bạn một máy."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Sử dụng được một số chức năng cơ bản của hệ điều hành cho máy tính cá nhân: giao diện, quản lí tệp và thư mục.", en: "Use some basic functions of a PC operating system: the interface and managing files and folders." },
          { vi: "Sử dụng được tiện ích kiểm tra đĩa và hợp mảnh để nâng cao hiệu quả của máy tính.", en: "Use the disk check and defragment utilities to make a computer work better." },
          { vi: "Sử dụng được một vài tiện ích cơ bản trên thiết bị di động: danh bạ, đồng hồ, quản lí ứng dụng.", en: "Use some basic utilities on mobile devices: contacts, the clock and app management." },
          { vi: "Đọc hiểu tên lệnh tiếng Anh và hướng dẫn bạn bằng câu tiếng Anh.", en: "Understand English command names and guide a partner in English." }
        ] }
      ],
      giang: [["Today you will practise three tasks: files and folders, disk utilities and mobile utilities.", "Hôm nay các em thực hành ba nhiệm vụ: tệp và thư mục, tiện ích đĩa, tiện ích di động."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Mã", en: "Code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "1.1.NC1c", en: "1.1.NC1c" }, { vi: "Tổ chức, lưu trữ và truy xuất dữ liệu: tạo cây thư mục hợp lí, đặt tên rõ ràng, tìm lại tệp nhanh.", en: "Organise, store and find data: build a sensible folder tree, use clear names and find files quickly." }],
            [{ vi: "AI 11.C3.MR2", en: "AI 11.C3.MR2" }, { vi: "Sử dụng tính năng AI có sẵn trong hệ điều hành (trợ lí ảo, ra lệnh bằng giọng nói) để làm việc nhanh hơn và biết giới hạn của nó.", en: "Use AI features built into the OS (virtual assistant, voice commands) to work faster, and know their limits." }]
          ] } }
      ],
      giang: [["A good folder tree helps you find your files in seconds.", "Cây thư mục tốt giúp các em tìm tệp trong vài giây."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["desktop", "/ˈdesktɒp/", "màn hình nền"],
            ["taskbar", "/ˈtɑːskbɑː(r)/", "thanh công việc"],
            ["folder", "/ˈfəʊldə(r)/", "thư mục"],
            ["right-click", "/ˌraɪt ˈklɪk/", "nháy nút phải chuột"],
            ["utility", "/juːˈtɪləti/", "tiện ích"],
            ["fragmented", "/fræɡˈmentɪd/", "bị phân mảnh"],
            ["defragment", "/ˌdiːfræɡˈment/", "hợp mảnh"],
            ["contacts", "/ˈkɒntækts/", "danh bạ"]
          ] } }
      ],
      tu: [["folder", "/ˈfəʊldə(r)/", "thư mục"], ["utility", "/juːˈtɪləti/", "tiện ích"]],
      giang: [["Listen and repeat: desktop, taskbar, folder.", "Nghe và nhắc lại: desktop, taskbar, folder."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Giao diện các hệ điều hành giống nhau ở đâu?", en: "What do OS interfaces have in common?" },
      khoi: [
        { p: { vi: "Máy tính Windows, Ubuntu và điện thoại có giao diện khác nhau nhưng nhiều điểm tương đồng. Em hãy chỉ ra một vài điểm.", en: "Windows, Ubuntu and phones look different, but they have a lot in common. Name some similarities." } },
        { hoi: {
          cau: { vi: "Điểm nào KHÔNG phải điểm chung của giao diện các hệ điều hành này?", en: "Which one is NOT shared by these interfaces?" },
          chon: [
            { vi: "Ứng dụng, tệp, thư mục hiện bằng biểu tượng có tên", en: "Apps, files and folders appear as named icons" },
            { vi: "Có thanh trạng thái báo giờ, mạng, pin", en: "A status bar shows the time, network and battery" },
            { vi: "Phải gõ lệnh mới mở được ứng dụng", en: "You must type a command to open an app" },
            { vi: "Có mục Cài đặt (Settings)", en: "There is a Settings app" }
          ],
          dung: 2,
          giai: { vi: "Đều là giao diện đồ hoạ: chỉ cần nháy hoặc chạm vào biểu tượng.", en: "They are all GUIs: you just click or tap an icon." }
        } }
      ],
      giang: [["Look at your computer and your phone. What is the same?", "Nhìn máy tính và điện thoại: có gì giống nhau?"]],
      hoiGV: [["Where is the status bar on Windows? On your phone?", "Thanh trạng thái nằm đâu trên Windows? Trên điện thoại?", "Windows: góc phải dưới; điện thoại: trên cùng."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ thao tác", en: "Warm-up game: Match the actions" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["click", "nháy chuột"],
          ["double-click", "nháy đúp chuột"],
          ["right-click", "nháy nút phải chuột"],
          ["drag and drop", "kéo thả chuột"],
          ["taskbar", "thanh công việc"],
          ["status bar", "thanh trạng thái"]
        ] } }
      ],
      giang: [["Match each mouse action with its Vietnamese name.", "Ghép mỗi thao tác chuột với tên tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · Nhiệm vụ 1a. Giao diện với người dùng", en: "Period 1 · Task 1a. The user interface" },
      tieu: { vi: "Màn hình nền Windows và Ubuntu", en: "The Windows and Ubuntu desktops" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai02/tin11-h02-1.svg", w: 520, h: 360, alt: "Màn hình nền Windows", chu: { vi: "Hình 2.1. Màn hình nền Windows", en: "Figure 2.1. The Windows desktop" } }],
          [{ hinh: "tin11-bai02/tin11-h02-2.svg", w: 520, h: 306, alt: "Màn hình nền Ubuntu", chu: { vi: "Hình 2.2. Màn hình nền Ubuntu", en: "Figure 2.2. The Ubuntu desktop" } }]
        ] },
        { bang: {
          dau: [{ vi: "Thành phần", en: "Part" }, { vi: "Windows", en: "Windows" }, { vi: "Ubuntu", en: "Ubuntu" }],
          hang: [
            [{ vi: "Thanh trạng thái", en: "Status bar" }, { vi: "Góc phải, dưới cùng", en: "Bottom right" }, { vi: "Góc phải, trên cùng", en: "Top right" }],
            [{ vi: "Truy cập nhanh", en: "Quick access" }, { vi: "Thanh công việc, nút Start", en: "Taskbar, Start button" }, { vi: "Cột biểu tượng bên trái", en: "The dock on the left" }]
          ] } }
      ],
      giang: [
        ["Every window and every icon has a name. The pointer selects objects.", "Mỗi cửa sổ, biểu tượng đều có tên; con trỏ dùng để chọn đối tượng."],
        ["Find the status bar on your screen. What does it show?", "Tìm thanh trạng thái trên màn hình: nó cho biết gì?"]
      ],
      lenh: [["Point to the taskbar.", "Chỉ vào thanh công việc."], ["Double-click the Recycle Bin.", "Nháy đúp vào Thùng rác."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Nhiệm vụ 1b. Quản lí tệp và thư mục", en: "Period 1 · Task 1b. Managing files and folders" },
      tieu: { vi: "File Explorer trên Windows 11", en: "File Explorer in Windows 11" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai02/tin11-h02-3.svg", w: 520, h: 446, alt: "Cửa sổ File Explorer", chu: { vi: "Hình 2.3. File Explorer (SGK – Windows 10)", en: "Figure 2.3. File Explorer (textbook – Windows 10)" } }],
          [{ bang: {
            dau: [{ vi: "Việc cần làm", en: "To do" }, { vi: "Windows 11", en: "Windows 11" }],
            hang: [
              [{ vi: "Mở File Explorer", en: "Open File Explorer" }, "Windows + E"],
              [{ vi: "Tạo thư mục", en: "New folder" }, "New → Folder"],
              [{ vi: "Đổi tên / Xoá", en: "Rename / Delete" }, "Rename / Delete"],
              [{ vi: "Di chuyển", en: "Move" }, "Cut → Paste"],
              [{ vi: "Sao chép", en: "Copy" }, "Copy → Paste"],
              [{ vi: "Xem thông tin", en: "Details" }, "Properties"]
            ] } }]
        ] },
        { p: { vi: "Trên Windows 11, nháy nút phải chuột: các lệnh Cut, Copy, Rename, Delete hiện thành hàng biểu tượng ở đầu bảng chọn; **Show more options** mở bảng chọn đầy đủ.", en: "In Windows 11, right-click: Cut, Copy, Rename and Delete appear as a row of icons at the top of the menu; **Show more options** opens the full menu." } }
      ],
      giang: [
        ["Press Windows and E to open File Explorer.", "Nhấn Windows + E để mở File Explorer."],
        ["Right-click an item to see what you can do with it.", "Nháy nút phải chuột vào một đối tượng để xem các lệnh dùng được."]
      ]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: tạo cây thư mục của lớp", en: "Hands-on: build your class folder tree" },
      khoi: [
        { cot: [
          [{ ma: "D:\\Lop11\n├── TinHoc\n│   ├── Bai01\n│   └── Bai02\n├── VatLi\n└── TiengAnh" }],
          [{ so: [
            { vi: "Mở File Explorer, vào ổ D (hoặc thư mục GV chỉ định), tạo thư mục **Lop11**.", en: "Open File Explorer, go to drive D (or the folder your teacher gives) and create a folder **Lop11**." },
            { vi: "Tạo các thư mục con như hình bên.", en: "Create the subfolders shown on the left." },
            { vi: "Đổi tên **TiengAnh** thành **English**.", en: "Rename **TiengAnh** to **English**." },
            { vi: "Di chuyển **Bai02** vào **VatLi** (Cut → Paste), rồi chuyển về chỗ cũ.", en: "Move **Bai02** into **VatLi** (Cut → Paste), then move it back." },
            { vi: "Xoá thư mục **English**, rồi khôi phục từ Thùng rác.", en: "Delete **English**, then restore it from the Recycle Bin." }
          ] }]
        ] }
      ],
      giang: [
        ["Work in pairs. Student A reads the steps in English, student B uses the mouse.", "Làm theo cặp: bạn A đọc các bước bằng tiếng Anh, bạn B thao tác."],
        ["After step three, swap roles.", "Sau bước 3, đổi vai."]
      ],
      lenh: [["Create a new folder.", "Tạo thư mục mới."], ["Swap roles.", "Đổi vai."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · Lỗi thường gặp · Common mistakes", en: "Period 1 · Common mistakes" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Copy rồi Paste: bản cũ vẫn còn ở chỗ cũ.", en: "Copy and Paste: the old file stays where it was.", dung: true },
          { vi: "Cut rồi Paste cũng giữ lại bản cũ.", en: "Cut and Paste also keeps the old file.", dung: false, giai: { vi: "Cut rồi Paste là di chuyển: chỗ cũ không còn.", en: "Cut and Paste moves it: the old place is empty." } },
          { vi: "Nháy chuột một lần vào biểu tượng trên màn hình nền là mở nó.", en: "A single click on a desktop icon opens it.", dung: false, giai: { vi: "Nháy một lần chỉ chọn; muốn mở phải nháy đúp.", en: "A single click only selects it; double-click to open it." } },
          { vi: "Tệp đã xoá thường nằm trong Thùng rác và khôi phục được.", en: "A deleted file usually goes to the Recycle Bin and can be restored.", dung: true }
        ] } }
      ],
      giang: [["These are the most common mistakes. True or false?", "Đây là các lỗi hay gặp nhất. Đúng hay sai?"]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Nhiệm vụ 1b. Quản lí tệp trên Ubuntu", en: "Period 1 · Task 1b. Managing files in Ubuntu" },
      tieu: { vi: "Trình quản lí tệp của Ubuntu", en: "The Ubuntu file manager" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai02/tin11-h02-4.svg", w: 520, h: 330, alt: "Trình quản lí tệp Ubuntu", chu: { vi: "Hình 2.4. Quản lí tệp trên Ubuntu", en: "Figure 2.4. Managing files in Ubuntu" } }],
          [{ hoi: {
            cau: { vi: "Trên Ubuntu, lệnh nào xoá tệp (đưa vào thùng rác)?", en: "In Ubuntu, which command deletes a file (sends it to the trash)?" },
            chon: [{ vi: "Rename", en: "Rename" }, { vi: "Move to Trash", en: "Move to Trash" }, { vi: "Open With...", en: "Open With..." }],
            dung: 1,
            giai: { vi: "Ubuntu dùng Move to Trash; các lệnh khác giống Windows: Rename, Copy, Cut, Properties.", en: "Ubuntu uses Move to Trash; the other commands are like Windows: Rename, Copy, Cut, Properties." }
          } }]
        ] }
      ],
      giang: [["Ubuntu has almost the same commands as Windows.", "Ubuntu có các lệnh gần giống Windows."]]
    },
    /* 12 */ { phut: 7,
      hd: { vi: "Tiết 2 · Nhiệm vụ 2. Tiện ích kiểm tra đĩa và hợp mảnh", en: "Period 2 · Task 2. Disk check and defragment" },
      tieu: { vi: "Dữ liệu được ghi trên đĩa cứng thế nào?", en: "How is data stored on a hard disk?" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai02/tin11-h02-6.svg", w: 520, h: 320, alt: "Đường ghi, cung, liên cung trên đĩa cứng", chu: { vi: "Hình 2.6. Đường ghi, cung, liên cung", en: "Figure 2.6. Tracks, sectors and clusters" } }],
          [{ ds: [
            { vi: "Đường ghi (**track**): các đường tròn đồng tâm; mỗi đường gồm nhiều cung (**sector**), mỗi cung 512 byte.", en: "**Tracks** are circles with the same centre; each track has many **sectors** of 512 bytes." },
            { vi: "Đọc, ghi theo **liên cung** (cluster), thường gồm 8 cung.", en: "Data is read and written in **clusters**, usually of 8 sectors." },
            { vi: "Tệp **bị phân mảnh** khi các liên cung nằm rải rác trên nhiều đường ghi → đầu từ phải di chuyển nhiều → đọc chậm.", en: "A file is **fragmented** when its clusters are on different tracks → the head moves a lot → reading is slow." },
            { vi: "Lỗi đĩa: dữ liệu “mồ côi”, chồng chéo, cung hỏng (**bad sector**).", en: "Disk errors: lost clusters, cross-linked files, **bad sectors**." }
          ] }]
        ] }
      ],
      giang: [
        ["A hard disk drive has metal platters and a read/write head.", "Ổ đĩa cứng có các đĩa kim loại và đầu từ đọc/ghi."],
        ["When a file is fragmented, the head has to move again and again.", "Khi tệp bị phân mảnh, đầu từ phải di chuyển nhiều lần."]
      ],
      hoiGV: [["Why does moving the head take time?", "Vì sao di chuyển đầu từ lại tốn thời gian?", "Đầu từ di chuyển cơ học, chậm hơn nhiều so với xử lí điện tử."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Mô phỏng hợp mảnh bằng Python", en: "Simulating defragmentation in Python" },
      khoi: [
        { p: { vi: "Mỗi ô là một liên cung: A, B là hai tệp, dấu chấm là ô trống. Chương trình đếm số lần đầu từ phải “nhảy” khi đọc mỗi tệp, trước và sau khi hợp mảnh.", en: "Each cell is a cluster: A and B are two files, a dot is free space. The program counts how many times the head must jump to read each file, before and after defragmenting." } },
        { py: "dia = [\"A\", \"B\", \"A\", \".\", \"B\", \"A\", \".\", \"B\", \"A\"]\n\ndef so_lan_nhay(dia, tep):\n    vt = [i for i, x in enumerate(dia) if x == tep]\n    return sum(1 for a, b in zip(vt, vt[1:]) if b != a + 1)\n\nprint(\"Before:\", \"\".join(dia))\nfor t in \"AB\":\n    print(\" \", t, \"jumps:\", so_lan_nhay(dia, t))\n\nmoi = sorted(x for x in dia if x != \".\") + [\".\"] * dia.count(\".\")\nprint(\"After: \", \"\".join(moi))\nfor t in \"AB\":\n    print(\" \", t, \"jumps:\", so_lan_nhay(moi, t))" },
        { hoi: {
          cau: { vi: "Sau khi hợp mảnh, đầu từ phải nhảy bao nhiêu lần để đọc tệp A?", en: "After defragmenting, how many jumps does the head need to read file A?" },
          chon: [{ vi: "0", en: "0" }, { vi: "2", en: "2" }, { vi: "3", en: "3" }],
          dung: 0,
          giai: { vi: "Các liên cung của A nằm liền nhau (AAAA) nên không phải nhảy; trước đó là 3 lần.", en: "The clusters of A are next to each other (AAAA), so there are no jumps; before, there were 3." }
        } }
      ],
      giang: [
        ["Run the program. Compare the jumps before and after.", "Chạy chương trình, so sánh số lần nhảy trước và sau."],
        ["This is exactly what the Optimize utility does on a real disk.", "Đó chính là việc tiện ích Optimize làm trên đĩa thật."]
      ],
      lenh: [["Click Run.", "Bấm Chạy."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Nhiệm vụ 2. Tiện ích kiểm tra đĩa và hợp mảnh", en: "Period 2 · Task 2. Disk check and defragment" },
      tieu: { vi: "Các bước kiểm tra đĩa và hợp mảnh", en: "Steps to check and defragment a disk" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "File Explorer → nháy nút phải chuột vào ổ đĩa → **Properties**.", en: "File Explorer → right-click the drive → **Properties**." },
            { vi: "Chọn trang **Tools**.", en: "Open the **Tools** tab." },
            { vi: "**Check**: kiểm tra, sửa lỗi đĩa. **Optimize**: tối ưu hoá, hợp mảnh.", en: "**Check**: find and fix disk errors. **Optimize**: optimise and defragment." }
          ] },
          { p: { vi: "Windows 11: gõ **defrag** vào ô tìm kiếm → Defragment and Optimize Drives → chọn ổ → **Analyze** hoặc **Optimize**.", en: "Windows 11: type **defrag** in the search box → Defragment and Optimize Drives → choose a drive → **Analyze** or **Optimize**." } }],
          [{ hinh: "tin11-bai02/tin11-h02-7.svg", w: 520, h: 330, alt: "Cửa sổ Properties, trang Tools", chu: { vi: "Hình 2.7. Properties → Tools", en: "Figure 2.7. Properties → Tools" } }]
        ] },
        { ghiNho: [{ vi: "Hợp mảnh chỉ có tác dụng với **đĩa từ** (HDD). Với ổ SSD, Windows không hợp mảnh mà dùng cách khác (trim).", en: "Defragmenting works only on **magnetic disks** (HDDs). For SSDs, Windows does not defragment; it uses another method (trim)." }] }
      ],
      giang: [
        ["Open the Optimize window and click Analyze. Don't wait for the full optimisation in class.", "Mở cửa sổ Optimize, bấm Analyze; trên lớp không cần chờ tối ưu hoá xong."],
        ["Is your drive a hard disk drive or a solid-state drive?", "Ổ của máy em là đĩa từ hay SSD?"]
      ]
    },
    /* 15 */ { phut: 6,
      hd: { vi: "Tiết 2 · Nhiệm vụ 3. Tiện ích trên thiết bị di động", en: "Period 2 · Task 3. Mobile utilities" },
      tieu: { vi: "Danh bạ và đồng hồ", en: "Contacts and the clock" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai02/tin11-h02-8.svg", w: 520, h: 450, alt: "Biểu tượng ứng dụng trên điện thoại", chu: { vi: "Hình 2.8. Màn hình chính điện thoại", en: "Figure 2.8. A phone home screen" } }],
          [{ ds: [
            { vi: "**Danh bạ**: chạm + để thêm liên hệ (tên, số, nhóm) → Lưu; mở liên hệ để Sửa, Chia sẻ, Xoá, gọi nhanh.", en: "**Contacts**: tap + to add a contact (name, number, group) → Save; open a contact to edit, share, delete or call it." },
            { vi: "**Đồng hồ**: Báo thức → + → chọn giờ, chọn một ngày hoặc lặp lại hằng ngày, đặt nhãn → Lưu.", en: "**Clock**: Alarm → + → choose a time, one day or every day, add a label → Save." },
            { vi: "Đồng hồ còn có hẹn giờ đếm lùi và bấm giờ chính xác đến 1/100 giây.", en: "The clock also has a countdown timer and a stopwatch accurate to 1/100 of a second." }
          ] }]
        ] }
      ],
      giang: [
        ["Use a fake name and number when you practise with contacts.", "Thực hành danh bạ thì dùng tên và số giả."],
        ["Set an alarm with an English label, for example 'Informatics homework'.", "Đặt báo thức có nhãn tiếng Anh, ví dụ “Informatics homework”."]
      ]
    },
    /* 16 */ { phut: 5,
      hd: { vi: "Tiết 2 · Nhiệm vụ 3 · Năng lực số & AI", en: "Period 2 · Task 3 · Digital skills & AI" },
      tieu: { vi: "Quản lí ứng dụng và trợ lí ảo", en: "App management and the virtual assistant" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Android**: Cài đặt → Apps → See all apps → chọn ứng dụng → Uninstall. Ứng dụng hệ thống có sẵn chỉ tắt được.", en: "**Android**: Settings → Apps → See all apps → choose an app → Uninstall. Built-in system apps can only be turned off." },
            { vi: "**iPhone**: chạm và giữ biểu tượng → Remove App → Delete App.", en: "**iPhone**: touch and hold the icon → Remove App → Delete App." },
            { vi: "**AI**: nói với trợ lí ảo “Set an alarm for 6:30 am every day” rồi kiểm tra lại trong ứng dụng Đồng hồ.", en: "**AI**: say to the virtual assistant “Set an alarm for 6:30 am every day”, then check it in the Clock app." }
          ] }],
          [{ hinh: "tin11-bai02/tin11-h02-9.svg", w: 520, h: 330, alt: "Truy cập tiện ích quản lí ứng dụng", chu: { vi: "Hình 2.9. Quản lí ứng dụng", en: "Figure 2.9. Managing apps" } }]
        ] }
      ],
      giang: [
        ["Remove apps you never use. They take storage and battery.", "Gỡ ứng dụng không dùng: chúng chiếm bộ nhớ và pin."],
        ["The assistant can understand you, but always check what it did.", "Trợ lí ảo hiểu được lời em nói, nhưng luôn kiểm tra lại kết quả."]
      ],
      hoiGV: [["Did the assistant set the alarm correctly? What could go wrong?", "Trợ lí ảo đặt báo thức đúng chưa? Có thể sai ở đâu?", "Nghe nhầm giờ, am/pm, không lặp lại hằng ngày."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Phím tắt mở File Explorer là gì?", en: "What is the shortcut to open File Explorer?" }, chon: ["Windows + D", "Windows + E", "Ctrl + E"], dung: 1, dap: { vi: "Windows + E.", en: "Windows + E." } },
          { cau: { vi: "Muốn di chuyển một thư mục, dùng lệnh nào?", en: "Which commands move a folder?" }, chon: ["Copy → Paste", "Cut → Paste", "Rename"], dung: 1, dap: { vi: "Cut → Paste.", en: "Cut → Paste." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Mỗi cung trên đĩa cứng chứa bao nhiêu byte?", en: "How many bytes does one sector of a hard disk hold?" }, chon: ["8", "512", "1024"], dung: 1, dap: { vi: "512 byte.", en: "512 bytes." } },
          { cau: { vi: "Tiện ích nào sửa lỗi cung hỏng?", en: "Which utility fixes bad sectors?" }, chon: ["Check", "Optimize", "Paste"], dung: 0, dap: { vi: "Check (kiểm tra đĩa).", en: "Check (disk check)." } },
          { cau: { vi: "Vì sao không cần hợp mảnh ổ SSD?", en: "Why don't we defragment an SSD?" }, dap: { vi: "SSD không có đầu từ di chuyển, đọc ở vị trí nào cũng nhanh như nhau.", en: "An SSD has no moving head, so it reads every location equally fast." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "FOLDER", hang: [
          { dap: "FILE", vt: 0, goiY: { vi: "Tệp (tiếng Anh).", en: "A named set of data stored on a disk." } },
          { dap: "OPTIMIZE", vt: 0, goiY: { vi: "Nút để hợp mảnh trong trang Tools.", en: "The button in the Tools tab that defragments a drive." } },
          { dap: "CLUSTER", vt: 1, goiY: { vi: "Liên cung (tiếng Anh).", en: "A group of sectors that is read and written together." } },
          { dap: "DESKTOP", vt: 0, goiY: { vi: "Màn hình nền (tiếng Anh).", en: "The main screen you see after you sign in." } },
          { dap: "SECTOR", vt: 1, goiY: { vi: "Cung trên đĩa, chứa 512 byte.", en: "A part of a track that holds 512 bytes." } },
          { dap: "TRACK", vt: 1, goiY: { vi: "Đường ghi (tiếng Anh).", en: "A circle on the disk where data is written." } }
        ], loiKet: { vi: "FOLDER – thư mục: hãy giữ thư mục của em luôn ngăn nắp!", en: "FOLDER – keep your folders tidy!" } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "File Explorer: New → Folder, Rename, Delete, Cut/Copy → Paste, Properties.", en: "File Explorer: New → Folder, Rename, Delete, Cut/Copy → Paste, Properties." },
          { vi: "Properties → Tools: Check sửa lỗi đĩa, Optimize hợp mảnh (chỉ với HDD).", en: "Properties → Tools: Check fixes disk errors, Optimize defragments (HDDs only)." },
          { vi: "Điện thoại: danh bạ, đồng hồ, quản lí ứng dụng, trợ lí ảo.", en: "Phones: contacts, the clock, app management and the virtual assistant." }
        ] },
        { so: [
          { vi: "Hoàn thành Worksheet 2; sắp xếp lại thư mục trên máy tính hoặc điện thoại ở nhà.", en: "Finish Worksheet 2; tidy the folders on your computer or phone at home." },
          { vi: "Luyện tập SGK: tạo, xoá nhóm danh bạ; dùng hẹn giờ và bấm giờ.", en: "Textbook practice: create and delete a contact group; use the timer and stopwatch." },
          { vi: "Chuẩn bị Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet.", en: "Prepare for Lesson 3. Open-source software and software on the Internet." }
        ] }
      ],
      giang: [["Let's review the key points, then note your homework.", "Cùng ôn ý chính rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 1,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet.", en: "See you in Lesson 3. Open-source software and software on the Internet." } }],
      giang: [["Please shut down your computers. Thank you, everyone.", "Các em tắt máy. Cảm ơn cả lớp."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"l": [["Name two things that all these screens have.", "Kể hai thứ mà mọi màn hình này đều có."]], "t": [["similarity", "/ˌsɪməˈlærəti/", "điểm giống nhau"]], "m": "Gợi ý câu khung: They all have… (icons, windows, a menu)."}, "6": {"l": [["Show me a double-click on your desk.", "Làm động tác nháy đúp trên mặt bàn cho thầy xem."]]}, "7": {"g": [["The taskbar is at the bottom of the Windows desktop.", "Thanh tác vụ nằm ở dưới màn hình nền Windows."]], "q": [["Where is the Start button in Windows? Where is the app menu in Ubuntu?", "Nút Start ở đâu trong Windows? Bảng ứng dụng ở đâu trong Ubuntu?", "Windows: on the taskbar; Ubuntu: Show Applications on the dock (bên trái hoặc dưới)."]], "t": [["taskbar", "/ˈtɑːskbɑː/", "thanh tác vụ"], ["dock", "/dɒk/", "thanh ứng dụng"]], "m": "Nếu phòng máy chỉ có Windows, dùng hình Ubuntu trên slide để so sánh."}, "8": {"g": [["File Explorer helps you create, copy, move and delete files and folders.", "File Explorer giúp tạo, sao chép, di chuyển và xoá tệp, thư mục."], ["Press Windows plus E to open it quickly.", "Bấm Windows + E để mở nhanh."]], "t": [["path", "/pɑːθ/", "đường dẫn"], ["shortcut", "/ˈʃɔːtkʌt/", "phím tắt"]], "m": "Làm mẫu chậm trên máy chiếu, nói to từng thao tác bằng tiếng Anh."}, "9": {"l": [["Create the folder tree in drive D. Raise your hand when you finish.", "Tạo cây thư mục ở ổ D. Giơ tay khi làm xong."]], "q": [["What is the path of the folder Bai02?", "Đường dẫn của thư mục Bai02 là gì?", "D:\\Lop11\\TinHoc\\Bai02"]], "m": "Đi vòng kiểm tra; HS xong trước giúp bạn bên cạnh bằng tiếng Anh."}, "10": {"q": [["What is the difference between Cut and Copy?", "Cut và Copy khác nhau thế nào?", "Cut moves the file; Copy keeps the old file and makes a new one."]], "l": [["Hands up for true, hands down for false.", "Giơ tay nếu đúng, bỏ tay xuống nếu sai."]]}, "11": {"m": "Chỉ cần HS nhận ra các thao tác giống Windows; không cần cài Ubuntu."}, "12": {"g": [["Data on a hard disk is stored in tracks and sectors.", "Dữ liệu trên đĩa cứng được lưu theo đường ghi và cung."], ["When parts of a file are far apart, the disk reads more slowly.", "Khi các phần của tệp nằm rải rác, đĩa đọc chậm hơn."]], "t": [["track", "/træk/", "đường ghi"], ["sector", "/ˈsektə/", "cung"], ["fragmented", "/ˈfræɡmentɪd/", "bị phân mảnh"]], "m": "Ví dụ dễ hiểu: sách bị xé trang để rải khắp thư viện thì đọc rất lâu."}, "13": {"q": [["After defragmenting, why does the head move fewer times?", "Sau khi chống phân mảnh, vì sao đầu đọc di chuyển ít hơn?", "The parts of each file are next to each other (các phần của tệp nằm liền nhau)."]], "t": [["defragment", "/ˌdiːfræɡˈment/", "chống phân mảnh"]], "m": "Cho HS dự đoán số lần di chuyển trước khi chạy chương trình."}, "14": {"g": [["SSDs do not need defragmenting; Windows optimises them in another way.", "Ổ SSD không cần chống phân mảnh; Windows tối ưu bằng cách khác."]], "t": [["optimise", "/ˈɒptɪmaɪz/", "tối ưu"]], "m": "Ở phòng máy chỉ cho HS bấm Analyze, không chạy Optimize để tránh mất thời gian tiết học."}, "15": {"l": [["Add one contact and set an alarm on your phone.", "Thêm một số liên lạc và đặt một báo thức trên điện thoại."]], "t": [["contact", "/ˈkɒntækt/", "danh bạ, liên lạc"], ["alarm", "/əˈlɑːm/", "báo thức"]], "m": "HS không có điện thoại thì làm theo cặp với bạn; nhắc chỉ dùng điện thoại cho bài tập."}, "16": {"q": [["Why can't you uninstall some built-in apps?", "Vì sao không gỡ được một số ứng dụng có sẵn?", "They are system apps the phone needs (ứng dụng hệ thống)."]], "t": [["uninstall", "/ˌʌnɪnˈstɔːl/", "gỡ cài đặt"]], "m": "Cho HS thử ra lệnh tiếng Anh với trợ lí ảo: Call Mom; What's the weather today?"}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["Which shortcut opens File Explorer?", "Phím tắt nào mở File Explorer?", "Windows + E"]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]]}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
