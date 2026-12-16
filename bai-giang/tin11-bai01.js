/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 1. Hệ điều hành · 2 tiết (90 phút) · tuần 1 theo kế hoạch giáo dục (PPCT_TinHoc_10_11_12.xlsx)
   Nguồn: SGK Tin học 11 KNTT tr.5–9 (qua trang tóm tắt tin-hoc/tin11-bai01.html); yêu cầu cần đạt, năng lực số
   1.1.NC1a, 1.1.NC1b và AI 11.C3.2 theo PPCT của tổ. Chưa đối chiếu với tệp PowerPoint Bài 1 (không tìm thấy trên Drive).
   Theo yêu cầu của thầy cho Tin 11: không dùng video, thay bằng hình và câu lệnh; chữ tiếng Anh nổi hơn chữ tiếng Việt.
   Thầy kiểm tra giúp: mốc phiên bản Windows (SGK), câu về Windows 10 ngừng hỗ trợ ngày 14/10/2025 (bổ sung ngoài SGK).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai01/. */
window.BAI_GIANG = {
  ma: "tin11-bai01",
  tieuDe: { vi: "Bài 1. Hệ điều hành", en: "Lesson 1. Operating systems" },
  tomTat: "../tin-hoc/tin11-bai01.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tuần 1 theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Máy tính, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "Computer, TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Một điện thoại Android và (nếu có) một iPhone để học sinh quan sát giao diện, tính năng AI.", en: "An Android phone and (if possible) an iPhone so that students can look at the interface and AI features." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 1 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 1 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Điện thoại của nhóm (nếu nhà trường cho phép) để tìm tính năng AI.", en: "A group phone (if the school allows it) to find AI features." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 1 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “An operating system manages the hardware”. Lớp khá: Mức 3 – nhóm trình bày 1 phút bằng tiếng Anh về một tính năng AI của hệ điều hành. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 1 in English. New classes: Level 1 – only the word list and the frame “An operating system manages the hardware”. Stronger classes: Level 3 – groups give a one-minute English talk about one AI feature of an operating system. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 1 (tài liệu tập huấn dạy học bằng tiếng Anh của Bộ chưa có bảng từ riêng cho bài này); phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "operating system (OS)", am: "/ˈɒpəreɪtɪŋ ˈsɪstəm/", nghia: "hệ điều hành", cau: "An operating system manages the hardware and provides services for application software." },
        { tu: "graphical user interface (GUI)", am: "/ˈɡræfɪkl ˈjuːzə(r) ˈɪntəfeɪs/", nghia: "giao diện đồ hoạ", cau: "A graphical user interface uses windows, icons and a mouse instead of typed commands." },
        { tu: "command line", am: "/kəˈmɑːnd laɪn/", nghia: "dòng lệnh", cau: "In DOS, users typed instructions on the command line." },
        { tu: "multitasking", am: "/ˌmʌltiˈtɑːskɪŋ/", nghia: "đa nhiệm", cau: "Multitasking lets a computer run several programs at the same time." },
        { tu: "plug and play", am: "/ˌplʌɡ ən ˈpleɪ/", nghia: "cắm là chạy", cau: "With plug and play, the system recognises a new device automatically." },
        { tu: "open source", am: "/ˌəʊpən ˈsɔːs/", nghia: "nguồn mở", cau: "Linux is open source, so anyone can read and change its code." },
        { tu: "kernel", am: "/ˈkɜːnl/", nghia: "nhân (hệ điều hành)", cau: "Android is built on the Linux kernel." },
        { tu: "application software", am: "/ˌæplɪˈkeɪʃn ˈsɒftweə(r)/", nghia: "phần mềm ứng dụng", cau: "Application software asks the operating system to open and save files." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả chức năng", en: "Describing functions" }, mau: ["An operating system manages files, memory and devices.", "A virtual assistant can set alarms and answer questions."] },
          { chucNang: { vi: "Kể mốc lịch sử", en: "Talking about history" }, mau: ["Windows 95 was released in 1995.", "Linus Torvalds wrote the first Linux kernel in 1991."] },
          { chucNang: { vi: "So sánh", en: "Comparing" }, mau: ["A GUI is easier to use than a command line.", "iOS runs only on Apple devices, whereas Android runs on many brands."] },
          { chucNang: { vi: "Giải thích quan hệ nhân quả", en: "Explaining cause and effect" }, mau: ["A microwave oven does not need an OS because it runs only one program.", "The application requests a service, so the OS writes the data to the disk."] }
        ],
        through: { vi: "Học sinh nói và viết tiếng Anh khi chơi ghép thẻ, khi sửa câu sai trong trò Đúng/Sai, khi viết một câu mô tả tính năng AI tìm được trên điện thoại và khi đọc kết quả chương trình Python (years ago, App, OS).", en: "Ss speak and write English when they match cards, correct false statements in the true/false game, write one sentence about an AI feature they find on a phone, and read the output of the Python programs (years ago, App, OS)." }
      },
      c4: {
        content: { vi: "Lịch sử hệ điều hành Windows và Linux; đặc điểm hệ điều hành di động; quan hệ phần cứng – hệ điều hành – phần mềm ứng dụng; AI trong hệ điều hành.", en: "The history of Windows and Linux; features of mobile operating systems; the relationship between hardware, the OS and applications; AI in operating systems." },
        communication: { vi: "Dùng từ khoá và mẫu câu ở mục b để kể mốc lịch sử, so sánh, giải thích; trình bày ngắn trong nhóm.", en: "Use the key words and sentence frames in b) to talk about history, compare and explain; give short talks in groups." },
        cognition: { vi: "Sắp xếp theo thời gian, so sánh dòng lệnh – giao diện đồ hoạ, iOS – Android; suy luận vì sao thiết bị đơn chức năng không cần hệ điều hành.", en: "Order events in time; compare the command line with the GUI and iOS with Android; reason why single-purpose devices need no OS." },
        culture: { vi: "Phần mềm thương mại và nguồn mở; tôn trọng bản quyền; dùng nguồn tin chính thức khi tìm hiểu công nghệ.", en: "Commercial and open-source software; respecting licences; using official sources when learning about technology." }
      },
      phieu: {
        tomTat: [
          "Operating systems have become more user-friendly: command line (DOS) → graphical user interface (Windows) → touch and voice.",
          "Windows (Microsoft) is commercial: Windows 1 (1985), Windows 3 multitasking (1990), Windows 95 Start button and plug and play, XP 64-bit (2001), Windows 11 (2021).",
          "Linux is open source: based on UNIX (1969); Linus Torvalds wrote the kernel in 1991; distributions such as Ubuntu; Android uses the Linux kernel.",
          "Mobile OSs: wireless connections, touch screens and sensors, personal utilities, battery saving. Applications request services from the OS, and the OS controls the hardware."
        ],
        viDu: {
          de: "Explain what happens, layer by layer, when you click Save in a word processor.",
          buoc: [
            "Step 1 – The user clicks Save in the application (application software layer).",
            "Step 2 – The application requests the OS services: find the file, open it, write the data, close it.",
            "Step 3 – The operating system controls the disk (hardware) and writes the data; then it reports success to the application."
          ]
        },
        cau: [
          { loai: "chon", de: "Which Windows version first had plug and play?", chon: ["Windows 1", "Windows 3.1", "Windows 95", "Windows XP"], dung: 2, dap: "C. Windows 95 (1995)." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["kernel", "nhân hệ điều hành"], ["multitasking", "đa nhiệm"], ["open source", "nguồn mở"], ["command line", "dòng lệnh"]], dap: "1 – nhân hệ điều hành; 2 – đa nhiệm; 3 – nguồn mở; 4 – dòng lệnh." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Linux is a commercial operating system.", dung: false }, { en: "Android is built on the Linux kernel.", dung: true }, { en: "A microwave oven needs an operating system.", dung: false }, { en: "Mobile operating systems support wireless connections.", dung: true }], dap: "F – T – F – T." },
          { loai: "dien", de: "Fill in the blanks: Applications do not control the hardware directly. They request ______ from the operating system, and the OS controls the ______.", dap: "services; hardware." },
          { loai: "giaiThich", de: "Name one AI feature of the operating system on your phone and explain in one or two English sentences what it does.", dap: "Example: The virtual assistant understands my voice and sets an alarm. / Adaptive battery learns which apps I use and saves energy." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 1, tr.5–9."
      },
      danhGia: {
        vatLi: [
          { vi: "Trình bày được các mốc chính của Windows và Linux, phân biệt thương mại – nguồn mở.", en: "Describes the main milestones of Windows and Linux and tells commercial from open-source software." },
          { vi: "Nêu được ít nhất ba đặc điểm của hệ điều hành di động.", en: "Gives at least three features of mobile operating systems." },
          { vi: "Giải thích được quan hệ phần cứng – hệ điều hành – phần mềm ứng dụng qua một ví dụ.", en: "Explains the relationship between hardware, the OS and applications with an example." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng từ khoá: operating system, GUI, multitasking, open source, kernel.", en: "Uses the key words correctly: operating system, GUI, multitasking, open source, kernel." },
          { vi: "Nói hoặc viết được câu so sánh và câu giải thích theo mẫu.", en: "Says or writes comparison and explanation sentences with the frames." }
        ],
        exit: [
          { vi: "Viết một câu tiếng Anh nêu một điểm khác nhau giữa Windows và Linux.", en: "Write one English sentence about a difference between Windows and Linux." },
          { vi: "Vì sao điện thoại thông minh cần hệ điều hành còn lò vi sóng thì không?", en: "Why does a smartphone need an operating system while a microwave oven does not?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: hệ điều hành quanh em, ghép thẻ từ", en: "Warm-up: operating systems around you, word matching" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu, năng lực số và AI; làm quen từ vựng; nhớ lại chức năng của hệ điều hành.", en: "Know the objectives and digital/AI goals; meet the key words; recall what an operating system does." },
        noiDung: { vi: "Mục tiêu; NLS 1.1.NC1a, 1.1.NC1b, AI 11.C3.2; bảng 8 từ; câu hỏi về chức năng hệ điều hành; trò ghép thẻ.", en: "Objectives; digital skills 1.1.NC1a, 1.1.NC1b and AI 11.C3.2; the 8-word list; a question on OS functions; the matching game." },
        sanPham: { vi: "Danh sách thiết bị có hệ điều hành; đáp án câu hỏi; kết quả ghép thẻ.", en: "A list of devices with an OS; the answer to the question; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài, mục tiêu (slide 1–3), phát phiếu từ vựng, đọc mẫu (slide 4), nêu câu hỏi khởi động (slide 5) và luật trò ghép thẻ (slide 6).", en: "T introduces the lesson and objectives (slides 1–3), hands out the word list and models the words (slide 4), asks the warm-up question (slide 5) and explains the matching game (slide 6).", noi: [["Listen and repeat after me.", "Nghe và nhắc lại theo thầy."], ["Which devices in your home have an operating system?", "Thiết bị nào trong nhà em có hệ điều hành?"]] },
          thucHien: { vi: "HS đọc từ, kể thiết bị, chọn đáp án, chơi ghép thẻ theo nhóm.", en: "Ss read the words, name devices, choose an answer and play the matching game in groups.", noi: [["Work in your groups.", "Làm việc theo nhóm."]] },
          baoCao: { vi: "Đại diện nhóm nêu thiết bị và tên hệ điều hành; nhóm nhanh nhất báo kết quả ghép thẻ.", en: "Group speakers name devices and their OSs; the fastest group reports its matches.", noi: [["Group one, please tell us your list.", "Nhóm một, đọc danh sách của nhóm."]] },
          ketLuan: { vi: "GV chốt: hệ điều hành quản lí phần cứng, tệp, cung cấp giao diện; dẫn vào lịch sử hệ điều hành.", en: "T concludes: the OS manages hardware and files and provides an interface; T leads into the history of OSs.", noi: [["Good job. Now let's travel back in time.", "Tốt lắm. Giờ cùng quay ngược thời gian."]] }
        } },
      { ten: { vi: "Hình thành kiến thức 1: lịch sử hệ điều hành cho máy tính cá nhân", en: "New knowledge 1: the history of PC operating systems" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Trình bày sơ lược lịch sử Windows (thương mại) và Linux (nguồn mở); luyện Python sắp xếp dòng thời gian.", en: "Outline the history of Windows (commercial) and Linux (open source); practise sorting a timeline in Python." },
        noiDung: { vi: "Dòng lệnh và giao diện đồ hoạ; các mốc Windows; UNIX – Linux – Android; chương trình Python; trò Đúng/Sai.", en: "The command line and the GUI; Windows milestones; UNIX – Linux – Android; the Python program; the true/false game." },
        sanPham: { vi: "Bảng mốc lịch sử trong vở; dòng thời gian in ra từ Python (thêm Ubuntu 2004); đáp án Đúng/Sai có sửa câu sai.", en: "A milestone table in notebooks; the Python timeline (with Ubuntu 2004 added); true/false answers with corrections." },
        toChuc: {
          chuyenGiao: { vi: "GV so sánh lệnh xoá tệp trên DOS và Windows (slide 7), giới thiệu bảng Windows (slide 8), Linux (slide 9); giao nhiệm vụ Python theo cặp (slide 10).", en: "T compares deleting a file in DOS and in Windows (slide 7), presents the Windows table (slide 8) and Linux (slide 9), and sets the Python pair task (slide 10).", noi: [["Which interface is easier for a beginner?", "Giao diện nào dễ hơn với người mới?"], ["Add a line for Ubuntu and run the program again.", "Thêm một dòng cho Ubuntu rồi chạy lại."]] },
          thucHien: { vi: "HS đọc SGK tr.5–7, ghi mốc vào vở; theo cặp chạy và sửa chương trình Python.", en: "Ss read pages 5–7 and note the milestones; in pairs they run and edit the Python program.", noi: [["Work in pairs and click Run.", "Làm theo cặp và bấm Chạy."]] },
          baoCao: { vi: "Một cặp đọc kết quả bằng tiếng Anh; cả lớp chơi Đúng/Sai (slide 11), sửa câu sai.", en: "One pair reads its output in English; the class plays true/false (slide 11) and corrects false statements.", noi: [["Read your output aloud, please.", "Đọc to kết quả của em."], ["It is false. Can you correct it?", "Câu này sai. Em sửa lại được không?"]] },
          ketLuan: { vi: "GV chốt: Windows thương mại, phổ biến; Linux nguồn mở, từ UNIX, là nền của Android.", en: "T concludes: Windows is commercial and popular; Linux is open source, based on UNIX ideas, and the base of Android.", noi: [["Remember: Windows is commercial, Linux is open source.", "Nhớ nhé: Windows thương mại, Linux nguồn mở."]] }
        } },
      { ten: { vi: "Hình thành kiến thức 2: hệ điều hành di động; quan hệ phần cứng – hệ điều hành – ứng dụng; AI trong hệ điều hành", en: "New knowledge 2: mobile OSs; hardware – OS – applications; AI in the OS" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Nêu đặc điểm hệ điều hành di động; giải thích quan hệ ba tầng; mô tả công nghệ AI trong hệ điều hành.", en: "Describe mobile OS features; explain the three layers; describe AI technologies in the OS." },
        noiDung: { vi: "Bảng đặc điểm; so sánh iOS – Android; Hình 1.4 và ví dụ lò vi sóng; mô phỏng Python yêu cầu dịch vụ; trợ lí ảo, quản lí pin thông minh.", en: "The feature table; iOS vs Android; Figure 1.4 and the microwave example; the Python service-request simulation; virtual assistants and smart battery management." },
        sanPham: { vi: "Câu trả lời về cảm biến; giải thích Hình 1.4; kết quả mô phỏng; tên một tính năng AI và một câu tiếng Anh mô tả.", en: "Answers about sensors; an explanation of Figure 1.4; the simulation output; one AI feature with an English sentence." },
        toChuc: {
          chuyenGiao: { vi: "GV cho HS quan sát điện thoại, nêu đặc điểm (slide 12–13); giải thích Hình 1.4, hỏi về lò vi sóng (slide 14); chạy mô phỏng (slide 15); giao nhiệm vụ tìm tính năng AI (slide 16).", en: "T lets Ss look at phones and name features (slides 12–13), explains Figure 1.4 and asks about the microwave (slide 14), runs the simulation (slide 15) and sets the AI feature task (slide 16).", noi: [["Name three sensors in your phone.", "Kể ba cảm biến trong điện thoại."], ["Why doesn't a microwave oven need an operating system?", "Vì sao lò vi sóng không cần hệ điều hành?"]] },
          thucHien: { vi: "HS thảo luận nhóm, chạy mô phỏng nhập tên tệp, tìm tính năng AI và kiểm tra trên trang hỗ trợ chính thức.", en: "Ss discuss in groups, run the simulation with a file name, find an AI feature and check it on the official support page.", noi: [["Check the information on the official website.", "Kiểm tra thông tin trên trang chính thức."]] },
          baoCao: { vi: "Các nhóm trình bày tính năng AI bằng một câu tiếng Anh; một HS giải thích Hình 1.4.", en: "Groups present their AI feature in one English sentence; one student explains Figure 1.4.", noi: [["Tell us your AI feature in one sentence.", "Nói tính năng AI của nhóm trong một câu."]] },
          ketLuan: { vi: "GV chốt đặc điểm hệ điều hành di động, quan hệ ba tầng, vai trò của AI và lưu ý kiểm tra nguồn tin.", en: "T sums up mobile OS features, the three layers, the role of AI and the need to check sources.", noi: [["The application asks, the operating system acts.", "Ứng dụng yêu cầu, hệ điều hành thực hiện."]] }
        } },
      { ten: { vi: "Luyện tập: hộp quà bí mật, ô chữ LINUX", en: "Practice: mystery boxes, the LINUX crossword" }, slide: [17, 19], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài; vận dụng vào thiết bị gia đình và tìm kiếm thông tin tin cậy.", en: "Consolidate the lesson; apply it to home devices and reliable searching." },
        noiDung: { vi: "Trò hộp quà 6 ô; ba nhiệm vụ vận dụng; ô chữ 5 hàng, từ khoá LINUX.", en: "A 6-box game; three application tasks; a 5-row crossword with the keyword LINUX." },
        sanPham: { vi: "Đáp án hộp quà; nhiệm vụ vận dụng đã chọn; từ khoá LINUX.", en: "Mystery box answers; the chosen application task; the keyword LINUX." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17), giới thiệu nhiệm vụ vận dụng (slide 18), tổ chức ô chữ (slide 19).", en: "T explains the mystery boxes (slide 17), presents the application tasks (slide 18) and runs the crossword (slide 19).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Các nhóm chọn hộp, trả lời; chọn một nhiệm vụ vận dụng; giải ô chữ.", en: "Groups pick boxes and answer; choose an application task; solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét; nhóm tìm ra từ khoá đọc to.", en: "Groups answer and the class comments; the group that finds the keyword reads it aloud.", noi: [["What is the keyword?", "Từ khoá là gì?"]] },
          ketLuan: { vi: "GV tổng hợp điểm các nhóm, chữa câu sai.", en: "T totals the group points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [20, 22], tiet: 2,
        mucTieu: { vi: "Hệ thống bốn ý chính; giao nhiệm vụ về nhà.", en: "Review the four key points; set homework." },
        noiDung: { vi: "Ghi nhớ; phiếu học tập Worksheet 1; chuẩn bị Bài 2.", en: "Key points; Worksheet 1; preparing for Lesson 2." },
        sanPham: { vi: "Phiếu ra lớp (exit ticket); nhiệm vụ về nhà ghi vào vở.", en: "Exit tickets; homework written in notebooks." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ (slide 20) và nhiệm vụ về nhà (slide 21).", en: "T shows the key points (slide 20) and the homework (slide 21).", noi: [["Let's summarise the four key points.", "Cùng tổng kết bốn ý chính."]] },
          thucHien: { vi: "HS ghi nhớ, làm phiếu ra lớp 2 câu.", en: "Ss note the key points and do the two-question exit ticket.", noi: [["Write one sentence about Windows and Linux.", "Viết một câu về Windows và Linux."]] },
          baoCao: { vi: "Hai HS đọc câu trả lời phiếu ra lớp.", en: "Two Ss read their exit-ticket answers.", noi: [["Read your sentence, please.", "Đọc câu của em."]] },
          ketLuan: { vi: "GV nhận xét tiết học, dặn chuẩn bị Bài 2 (slide 22).", en: "T comments on the lesson and asks Ss to prepare Lesson 2 (slide 22).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 1. Máy tính và xã hội tri thức", en: "Topic 1. Computers and the knowledge society" },
      tieu: { vi: "Bài 1. Hệ điều hành", en: "Lesson 1. Operating systems" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 1 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Week 1 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Welcome to Informatics 11.", "Chào cả lớp. Chào mừng các em đến với Tin học 11."],
        ["Our first lesson is Lesson 1: Operating systems.", "Bài đầu tiên là Bài 1: Hệ điều hành."],
        ["Every computer and every smartphone you use has an operating system.", "Máy tính hay điện thoại thông minh nào các em dùng cũng có hệ điều hành."]
      ],
      lenh: [["Open your textbooks to page 5, please.", "Các em mở sách trang 5."], ["Sit in your groups of four.", "Các em ngồi theo nhóm bốn bạn."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Trình bày sơ lược lịch sử phát triển của hệ điều hành cho máy tính cá nhân: một hệ điều hành thương mại (Windows) và một hệ điều hành nguồn mở (Linux).", en: "Outline the history of operating systems for personal computers: one commercial system (Windows) and one open-source system (Linux)." },
          { vi: "Nêu được một số đặc điểm của hệ điều hành cho thiết bị di động.", en: "Describe some features of operating systems for mobile devices." },
          { vi: "Giải thích được mối quan hệ giữa phần cứng, hệ điều hành và phần mềm ứng dụng.", en: "Explain the relationship between hardware, the operating system and application software." },
          { vi: "Dùng đúng các từ khoá tiếng Anh của bài khi nói và viết.", en: "Use the key English words of the lesson when you speak and write." }
        ] }
      ],
      giang: [
        ["Here are our four objectives today.", "Đây là bốn mục tiêu của bài hôm nay."],
        ["At the end, I will ask you to explain the relationship between hardware, the operating system and applications.", "Cuối bài, thầy sẽ hỏi các em giải thích mối quan hệ giữa phần cứng, hệ điều hành và phần mềm ứng dụng."]
      ]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Mã", en: "Code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "1.1.NC1a", en: "1.1.NC1a" }, { vi: "Xác định nhu cầu thông tin và tìm kiếm thông tin về lịch sử các hệ điều hành trên Internet.", en: "Identify what information you need and search the Internet for the history of operating systems." }],
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Lọc và chọn nguồn tin cậy (trang chính thức của Microsoft, Linux Foundation…) khi kiểm tra các mốc lịch sử.", en: "Filter and choose reliable sources (official Microsoft or Linux Foundation pages…) when you check dates." }],
            [{ vi: "AI 11.C3.2", en: "AI 11.C3.2" }, { vi: "Mô tả một số công nghệ AI tích hợp trong hệ điều hành: trợ lí ảo, quản lí pin và ứng dụng thông minh.", en: "Describe some AI technologies built into operating systems: virtual assistants, smart battery and app management." }]
          ] } }
      ],
      giang: [
        ["Today you will also practise searching for reliable information.", "Hôm nay các em cũng luyện tìm kiếm thông tin tin cậy."],
        ["And you will see how AI works inside the operating system on your phone.", "Và các em sẽ thấy AI hoạt động bên trong hệ điều hành trên điện thoại của mình."]
      ]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["operating system (OS)", "/ˈɒpəreɪtɪŋ ˈsɪstəm/", "hệ điều hành"],
            ["graphical user interface (GUI)", "/ˈɡræfɪkl ˈjuːzə(r) ˈɪntəfeɪs/", "giao diện đồ hoạ"],
            ["command line", "/kəˈmɑːnd laɪn/", "dòng lệnh"],
            ["multitasking", "/ˌmʌltiˈtɑːskɪŋ/", "đa nhiệm"],
            ["plug and play", "/ˌplʌɡ ən ˈpleɪ/", "cắm là chạy"],
            ["open source", "/ˌəʊpən ˈsɔːs/", "nguồn mở"],
            ["kernel", "/ˈkɜːnl/", "nhân (hệ điều hành)"],
            ["application software", "/ˌæplɪˈkeɪʃn ˈsɒftweə(r)/", "phần mềm ứng dụng"]
          ] } }
      ],
      tu: [["operating system", "/ˈɒpəreɪtɪŋ ˈsɪstəm/", "hệ điều hành"], ["interface", "/ˈɪntəfeɪs/", "giao diện"], ["kernel", "/ˈkɜːnl/", "nhân"]],
      giang: [
        ["Listen and repeat after me: operating system.", "Các em nghe và nhắc lại: operating system."],
        ["GUI stands for graphical user interface. We usually say 'gooey'.", "GUI là viết tắt của graphical user interface, thường đọc là “gu-i”."]
      ],
      lenh: [["Read the words silently for one minute.", "Các em đọc thầm các từ trong một phút."], ["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Hệ điều hành có ở đâu quanh em?", en: "Where are operating systems around you?" },
      khoi: [
        { p: { vi: "Kể tên các thiết bị trong gia đình em có hệ điều hành và tên hệ điều hành đó (nếu biết).", en: "Name the devices in your home that have an operating system, and the name of the system if you know it." } },
        { hoi: {
          cau: { vi: "Hệ điều hành KHÔNG làm công việc nào sau đây?", en: "Which job does an operating system NOT do?" },
          chon: [
            { vi: "Quản lí tệp và thư mục", en: "Manage files and folders" },
            { vi: "Điều khiển thiết bị ngoại vi (máy in, chuột…)", en: "Control peripheral devices (printers, mice…)" },
            { vi: "Soạn sẵn nội dung bài văn cho học sinh", en: "Write an essay for a student" },
            { vi: "Cung cấp giao diện để người dùng giao tiếp với máy", en: "Provide an interface between the user and the computer" }
          ],
          dung: 2,
          giai: { vi: "Soạn bài văn là việc của phần mềm ứng dụng (hoặc của người dùng), không phải chức năng của hệ điều hành.", en: "Writing an essay is a job for application software (or for the user), not a function of the operating system." }
        } }
      ],
      giang: [
        ["Think about your home. Which devices have an operating system?", "Các em nghĩ về gia đình mình: thiết bị nào có hệ điều hành?"],
        ["Then choose the job that an operating system does NOT do.", "Sau đó chọn công việc mà hệ điều hành KHÔNG làm."]
      ],
      hoiGV: [["Does your smart TV have an operating system?", "Ti vi thông minh nhà em có hệ điều hành không?", "Có: Android TV, Tizen, webOS…"]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["operating system", "hệ điều hành"],
          ["graphical user interface", "giao diện đồ hoạ"],
          ["multitasking", "đa nhiệm"],
          ["open source", "nguồn mở"],
          ["plug and play", "cắm là chạy"],
          ["application software", "phần mềm ứng dụng"]
        ] } }
      ],
      giang: [
        ["Let's play a matching game. Match each English word with its Vietnamese meaning.", "Chơi trò ghép thẻ: ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."],
        ["The fastest group wins.", "Nhóm nhanh nhất thắng."]
      ]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Sơ lược lịch sử hệ điều hành cho máy tính cá nhân", en: "Period 1 · 1. A short history of PC operating systems" },
      tieu: { vi: "Từ dòng lệnh đến giao diện đồ hoạ", en: "From the command line to the graphical user interface" },
      khoi: [
        { cot: [
          [
            { p: { vi: "Hệ điều hành ngày càng **thân thiện**: từ gõ lệnh → giao diện đồ hoạ (cửa sổ, biểu tượng, chuột) → điều khiển bằng giọng nói.", en: "Operating systems have become more **user-friendly**: from typing commands → a GUI (windows, icons, a mouse) → voice control." } },
            { p: { vi: "Trên DOS, muốn xoá tệp phải gõ đúng lệnh:", en: "In DOS, to delete a file you had to type the exact command:" } },
            { ma: "C:\\> erase C:\\dulieu\\danhsach.txt" },
            { p: { vi: "Trên Windows: chọn tệp rồi nhấn phím **Delete** hoặc kéo vào Thùng rác.", en: "In Windows: select the file and press **Delete**, or drag it to the Recycle Bin." } }
          ],
          [
            { hinh: "tin11-bai01/tin11-h01-1.svg", alt: "Màn hình dòng lệnh DOS", chu: { vi: "Giao diện dòng lệnh (DOS)", en: "Command-line interface (DOS)" } },
            { hinh: "tin11-bai01/tin11-h01-2.svg", alt: "Giao diện đồ hoạ Windows", chu: { vi: "Giao diện đồ hoạ (Windows)", en: "Graphical user interface (Windows)" } }
          ]
        ] }
      ],
      giang: [
        ["Early PC operating systems used a command line. You had to remember every command.", "Hệ điều hành thời đầu dùng dòng lệnh, người dùng phải nhớ từng lệnh."],
        ["The graphical user interface changed everything: windows, icons and a mouse.", "Giao diện đồ hoạ thay đổi tất cả: cửa sổ, biểu tượng và chuột."],
        ["Plug and play means you connect a device and the system finds the driver for you.", "Cắm là chạy nghĩa là cắm thiết bị vào, hệ điều hành tự tìm trình điều khiển."]
      ],
      hoiGV: [["Which interface is easier for a beginner? Why?", "Giao diện nào dễ hơn với người mới? Vì sao?", "GUI: không cần nhớ lệnh, thao tác trực quan."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1a. Hệ điều hành Windows (thương mại)", en: "Period 1 · 1a. Windows (a commercial OS)" },
      tieu: { vi: "Các mốc phát triển của Windows", en: "Milestones of Windows" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năm", en: "Year" }, { vi: "Phiên bản", en: "Version" }, { vi: "Điểm mới", en: "What was new" }],
          hang: [
            ["1985", "Windows 1", { vi: "Giao diện đồ hoạ chạy trên DOS", en: "A GUI running on top of DOS" }],
            ["1990", "Windows 3 (3.1, 3.11)", { vi: "Đa nhiệm; kéo thả (3.1); kết nối mạng (3.11)", en: "Multitasking; drag and drop (3.1); networking (3.11)" }],
            ["1995", "Windows 95", { vi: "Tích hợp hệ điều hành; nút Start, thanh tác vụ, lối tắt; cắm là chạy đầu tiên", en: "A complete OS; the Start button, taskbar and shortcuts; the first plug and play" }],
            ["2001", "Windows XP", { vi: "Có bản 64 bit", en: "A 64-bit version" }],
            ["2009 – 2015", "Windows 7, 8, 10", { vi: "Giao diện cải tiến, hỗ trợ màn hình cảm ứng", en: "Better interfaces and touch-screen support" }],
            ["2021", "Windows 11", { vi: "Phiên bản mới nhất hiện nay", en: "The latest version today" }]
          ] } },
        { ghiNho: [{ vi: "Windows là phần mềm **thương mại** (phải mua bản quyền). Năm 2018 hơn 86% máy tính cá nhân dùng Windows. Microsoft đã ngừng hỗ trợ Windows 10 từ ngày 14/10/2025.", en: "Windows is **commercial** software (you must buy a licence). In 2018 more than 86% of personal computers used Windows. Microsoft ended support for Windows 10 on 14 October 2025." }] }
      ],
      giang: [
        ["Windows is a commercial operating system made by Microsoft.", "Windows là hệ điều hành thương mại của Microsoft."],
        ["Windows 3 brought multitasking: you could run several programs at the same time.", "Windows 3 mang lại đa nhiệm: chạy nhiều chương trình cùng lúc."],
        ["Windows 95 introduced the Start button and plug and play.", "Windows 95 có nút Start và cắm là chạy."]
      ],
      hoiGV: [["Which version is on the computers in our lab?", "Máy tính phòng tin của trường dùng phiên bản nào?", "Cho học sinh xem mục Settings → System → About."]]
    },
    /* 9 */ { phut: 5,
      hd: { vi: "Tiết 1 · 1b. Hệ điều hành Linux (nguồn mở)", en: "Period 1 · 1b. Linux (an open-source OS)" },
      tieu: { vi: "Từ UNIX đến Linux và Android", en: "From UNIX to Linux and Android" },
      khoi: [
        { cot: [
          [
            { ds: [
              { vi: "1969: **UNIX** ra đời – đa nhiệm, nhiều người dùng.", en: "1969: **UNIX** appeared – multitasking and multi-user." },
              { vi: "1991: sinh viên Phần Lan **Linus Torvalds** viết nhân Linux; 1994: Linux 1.0, **nguồn mở** miễn phí.", en: "1991: the Finnish student **Linus Torvalds** wrote the Linux kernel; 1994: Linux 1.0, free and **open source**." },
              { vi: "Các bản phân phối: Red Hat, SUSE, Ubuntu (2004)…", en: "Distributions: Red Hat, SUSE, Ubuntu (2004)…" },
              { vi: "Linux chạy trên phần lớn máy chủ, thiết bị nhúng; **Android** dùng nhân Linux.", en: "Linux runs most servers and embedded devices; **Android** uses the Linux kernel." }
            ] }
          ],
          [
            { hinh: "tin11-bai01/tin11-h01-3.svg", alt: "Giao diện Ubuntu", chu: { vi: "Giao diện Ubuntu", en: "The Ubuntu desktop" } }
          ]
        ] }
      ],
      giang: [
        ["Linux is open source. Anyone can read, change and share its code for free.", "Linux là nguồn mở: ai cũng được đọc, sửa và chia sẻ mã miễn phí."],
        ["The kernel is the core part of an operating system.", "Nhân là phần lõi của hệ điều hành."],
        ["Your Android phone runs on a Linux kernel.", "Điện thoại Android của các em chạy trên nhân Linux."]
      ],
      tu: [["distribution", "/ˌdɪstrɪˈbjuːʃn/", "bản phân phối"], ["server", "/ˈsɜːvə(r)/", "máy chủ"]]
    },
    /* 10 */ { them: true, phut: 6,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: sắp xếp dòng thời gian bằng Python", en: "Hands-on: build a timeline with Python" },
      khoi: [
        { p: { vi: "Chạy chương trình, rồi thêm một dòng cho **Ubuntu (2004)** và chạy lại. Mỗi hệ điều hành cách nay bao nhiêu năm?", en: "Run the program, then add a line for **Ubuntu (2004)** and run it again. How many years ago did each system appear?" } },
        { py: "mocs = [\n    (1995, \"Windows 95\"),\n    (1969, \"UNIX\"),\n    (1991, \"Linux kernel\"),\n    (1985, \"Windows 1\"),\n    (2021, \"Windows 11\"),\n]\nnam_nay = 2026\nfor nam, ten in sorted(mocs):\n    print(nam, \"-\", ten, \"-\", nam_nay - nam, \"years ago\")" },
        { hoi: {
          cau: { vi: "Hệ điều hành nào trong danh sách ra đời sớm nhất?", en: "Which system in the list appeared first?" },
          chon: [{ vi: "Windows 1", en: "Windows 1" }, { vi: "UNIX", en: "UNIX" }, { vi: "Nhân Linux", en: "The Linux kernel" }],
          dung: 1,
          giai: { vi: "UNIX ra đời năm 1969, Linux được xây dựng theo ý tưởng của UNIX.", en: "UNIX appeared in 1969; Linux was built on the ideas of UNIX." }
        } }
      ],
      giang: [
        ["The program stores pairs of a year and a name, then sorts them by year.", "Chương trình lưu các cặp (năm, tên) rồi sắp xếp theo năm."],
        ["Add Ubuntu and run the program again.", "Các em thêm Ubuntu rồi chạy lại."]
      ],
      lenh: [["Click Run.", "Bấm Chạy."], ["Work in pairs.", "Làm theo cặp."]]
    },
    /* 11 */ { phut: 4,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Windows 95 là phiên bản đầu tiên có tính năng cắm là chạy.", en: "Windows 95 was the first version with plug and play.", dung: true },
          { vi: "Linux là hệ điều hành thương mại của Microsoft.", en: "Linux is a commercial operating system made by Microsoft.", dung: false, giai: { vi: "Linux là nguồn mở, do Linus Torvalds khởi xướng.", en: "Linux is open source; Linus Torvalds started it." } },
          { vi: "UNIX là hệ điều hành đa nhiệm, nhiều người dùng.", en: "UNIX is a multitasking, multi-user operating system.", dung: true },
          { vi: "Windows 3 mang lại tính năng đa nhiệm.", en: "Windows 3 brought multitasking.", dung: true },
          { vi: "Android không liên quan gì đến Linux.", en: "Android has nothing to do with Linux.", dung: false, giai: { vi: "Android dùng nhân Linux.", en: "Android uses the Linux kernel." } }
        ] } }
      ],
      giang: [
        ["You have twenty seconds for each statement. True or false?", "Mỗi câu có 20 giây. Đúng hay sai?"],
        ["If it is false, correct it in English.", "Nếu sai, các em sửa lại bằng tiếng Anh."]
      ]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Hệ điều hành cho thiết bị di động", en: "Period 2 · 2. Operating systems for mobile devices" },
      tieu: { vi: "Đặc điểm của hệ điều hành di động", en: "Features of mobile operating systems" },
      khoi: [
        { bang: {
          dau: [{ vi: "Đặc điểm", en: "Feature" }, { vi: "Ví dụ", en: "Examples" }],
          hang: [
            [{ vi: "Kết nối không dây", en: "Wireless connections" }, { vi: "Wi-Fi, 3G/4G/5G, Bluetooth, NFC", en: "Wi-Fi, 3G/4G/5G, Bluetooth, NFC" }],
            [{ vi: "Giao diện cảm ứng, cảm biến", en: "Touch interface and sensors" }, { vi: "Vuốt, chạm, lắc; bàn phím ảo; cảm biến xoay màn hình", en: "Swipe, tap, shake; a virtual keyboard; a screen-rotation sensor" }],
            [{ vi: "Tiện ích cá nhân", en: "Personal utilities" }, { vi: "Máy ảnh, định vị, theo dõi sức khoẻ", en: "Camera, location, health tracking" }],
            [{ vi: "Tiết kiệm năng lượng", en: "Saving energy" }, { vi: "Chế độ tiết kiệm pin, tắt ứng dụng chạy ngầm", en: "Battery saver, closing background apps" }]
          ] } }
      ],
      giang: [
        ["A mobile operating system is designed for small, battery-powered devices with touch screens.", "Hệ điều hành di động dành cho thiết bị nhỏ, chạy pin, màn hình cảm ứng."],
        ["Mobile devices are always connected without wires.", "Thiết bị di động luôn kết nối không dây."]
      ],
      hoiGV: [["Name three sensors in your phone.", "Kể ba cảm biến trong điện thoại của em.", "Cảm biến gia tốc, ánh sáng, vân tay, GPS…"]]
    },
    /* 13 */ { phut: 4,
      hd: { vi: "Tiết 2 · 2. Hệ điều hành cho thiết bị di động", en: "Period 2 · 2. Operating systems for mobile devices" },
      tieu: { vi: "iOS và Android", en: "iOS and Android" },
      khoi: [
        { bang: {
          dau: ["", { vi: "iOS", en: "iOS" }, { vi: "Android", en: "Android" }],
          hang: [
            [{ vi: "Hãng phát triển", en: "Developer" }, "Apple", "Google"],
            [{ vi: "Thiết bị", en: "Devices" }, { vi: "Chỉ iPhone, iPad của Apple", en: "Only Apple iPhones and iPads" }, { vi: "Nhiều hãng: Samsung, Xiaomi, Oppo…", en: "Many brands: Samsung, Xiaomi, Oppo…" }],
            [{ vi: "Mã nguồn", en: "Source code" }, { vi: "Đóng", en: "Closed" }, { vi: "Phần lớn mở (nhân Linux)", en: "Mostly open (Linux kernel)" }],
            [{ vi: "Kho ứng dụng", en: "App store" }, "App Store", "Google Play"]
          ] } }
      ],
      giang: [
        ["The two most popular mobile operating systems are iOS and Android.", "Hai hệ điều hành di động phổ biến nhất là iOS và Android."],
        ["iOS runs only on Apple devices. Android runs on phones from many brands.", "iOS chỉ chạy trên thiết bị Apple; Android chạy trên điện thoại của nhiều hãng."]
      ]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Phần cứng, hệ điều hành và phần mềm ứng dụng", en: "Period 2 · 3. Hardware, the OS and applications" },
      tieu: { vi: "Mối quan hệ giữa ba tầng", en: "How the three layers work together" },
      khoi: [
        { cot: [
          [
            { ds: [
              { vi: "Lò vi sóng chỉ chạy một chương trình ghi sẵn trong ROM, **không cần** hệ điều hành.", en: "A microwave oven runs one program stored in ROM, so it does **not** need an operating system." },
              { vi: "Thiết bị đa năng (máy tính, điện thoại) chạy nhiều ứng dụng → **cần** hệ điều hành quản lí phần cứng.", en: "Multipurpose devices (computers, phones) run many applications, so they **need** an operating system to manage the hardware." },
              { vi: "Ứng dụng không điều khiển trực tiếp phần cứng mà **yêu cầu dịch vụ** của hệ điều hành (mở, ghi, đóng tệp…).", en: "Applications do not control the hardware directly; they **request services** from the OS (open, write, close a file…)." }
            ] }
          ],
          [
            { hinh: "tin11-bai01/tin11-h01-4.svg", alt: "Quan hệ người dùng – phần mềm ứng dụng – hệ điều hành – phần cứng", chu: { vi: "Hình 1.4. Các tầng của hệ thống máy tính", en: "Figure 1.4. Layers of a computer system" } }
          ]
        ] }
      ],
      giang: [
        ["Look at Figure 1.4. The user talks to the application, the application talks to the operating system, and the operating system controls the hardware.", "Xem Hình 1.4: người dùng làm việc với ứng dụng, ứng dụng nhờ hệ điều hành, hệ điều hành điều khiển phần cứng."],
        ["Why doesn't a microwave oven need an operating system?", "Vì sao lò vi sóng không cần hệ điều hành?"]
      ],
      hoiGV: [["What happens when you click Save in a word processor?", "Khi bấm Lưu trong phần mềm soạn thảo thì điều gì xảy ra?", "Ứng dụng gọi dịch vụ ghi tệp của hệ điều hành; hệ điều hành ghi dữ liệu xuống ổ đĩa."]]
    },
    /* 15 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Phần cứng, hệ điều hành và phần mềm ứng dụng", en: "Period 2 · 3. Hardware, the OS and applications" },
      tieu: { vi: "Mô phỏng: ứng dụng yêu cầu dịch vụ của hệ điều hành", en: "Simulation: an application asks the OS for services" },
      khoi: [
        { p: { vi: "Chương trình mô phỏng việc bấm **Lưu**: ứng dụng gửi lần lượt các yêu cầu, hệ điều hành trả lời. Nhập tên tệp khi chạy.", en: "The program simulates clicking **Save**: the application sends requests one by one and the OS answers. Type a file name when it runs." } },
        { py: "def he_dieu_hanh(yeu_cau, tep):\n    dich_vu = {\n        \"find\": \"OS: searching the disk for \" + tep,\n        \"open\": \"OS: opening \" + tep,\n        \"write\": \"OS: writing data to \" + tep,\n        \"close\": \"OS: closing \" + tep,\n    }\n    return dich_vu.get(yeu_cau, \"OS: unknown request\")\n\ntep = input(\"File name: \")\nfor yc in [\"find\", \"open\", \"write\", \"close\"]:\n    print(\"App ->\", yc)\n    print(he_dieu_hanh(yc, tep))", vao: "baitap.docx" },
        { hoi: {
          cau: { vi: "Trong mô phỏng, ai trực tiếp ghi dữ liệu xuống ổ đĩa?", en: "In the simulation, who writes the data to the disk directly?" },
          chon: [{ vi: "Người dùng", en: "The user" }, { vi: "Phần mềm ứng dụng", en: "The application" }, { vi: "Hệ điều hành", en: "The operating system" }],
          dung: 2,
          giai: { vi: "Ứng dụng chỉ gửi yêu cầu; hệ điều hành điều khiển ổ đĩa.", en: "The application only sends requests; the operating system controls the disk." }
        } }
      ],
      giang: [
        ["The function he_dieu_hanh plays the role of the operating system.", "Hàm he_dieu_hanh đóng vai hệ điều hành."],
        ["The application never touches the disk. It only asks the OS.", "Ứng dụng không chạm vào ổ đĩa, nó chỉ nhờ hệ điều hành."]
      ],
      lenh: [["Run the program and type a file name.", "Chạy chương trình và nhập tên tệp."]]
    },
    /* 16 */ { phut: 6,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI trong hệ điều hành", en: "AI inside the operating system" },
      khoi: [
        { ds: [
          { vi: "**Trợ lí ảo**: Siri (iOS), Google Assistant/Gemini (Android), Copilot (Windows 11) – hiểu giọng nói, đặt báo thức, tìm thông tin.", en: "**Virtual assistants**: Siri (iOS), Google Assistant/Gemini (Android), Copilot (Windows 11) – they understand speech, set alarms and find information." },
          { vi: "**Quản lí thông minh**: học thói quen dùng máy để tiết kiệm pin, đưa ứng dụng ít dùng vào chế độ ngủ, gợi ý ứng dụng.", en: "**Smart management**: the OS learns your habits to save battery, puts rarely used apps to sleep and suggests apps." },
          { vi: "**Nhận dạng**: mở khoá bằng khuôn mặt, vân tay; chuyển giọng nói thành văn bản.", en: "**Recognition**: face or fingerprint unlock; speech-to-text." }
        ] },
        { p: { vi: "Nhiệm vụ nhóm (3 phút): tìm trên điện thoại một tính năng AI của hệ điều hành, ghi tên tính năng và một câu tiếng Anh mô tả nó. Kiểm tra lại thông tin trên trang hỗ trợ chính thức của hãng.", en: "Group task (3 minutes): find one AI feature of the OS on a phone, write its name and one English sentence describing it. Check it on the official support page of the company." } }
      ],
      giang: [
        ["Modern operating systems use AI to help you.", "Hệ điều hành hiện đại dùng AI để hỗ trợ các em."],
        ["Remember to check information on official pages, not on random websites.", "Nhớ kiểm tra thông tin trên trang chính thức, không dựa vào trang bất kì."]
      ],
      hoiGV: [["How does the OS know which apps to put to sleep?", "Hệ điều hành dựa vào đâu để biết ứng dụng nào cho ngủ?", "Học từ dữ liệu sử dụng: tần suất, thời điểm mở ứng dụng."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Phiên bản Windows nào đầu tiên có nút Start?", en: "Which Windows version first had the Start button?" }, chon: ["Windows 3.1", "Windows 95", "Windows XP"], dung: 1, dap: { vi: "Windows 95 (1995).", en: "Windows 95 (1995)." } },
          { cau: { vi: "Ai viết nhân Linux đầu tiên?", en: "Who wrote the first Linux kernel?" }, chon: ["Bill Gates", "Linus Torvalds", "Steve Jobs"], dung: 1, dap: { vi: "Linus Torvalds (1991).", en: "Linus Torvalds (1991)." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Vì sao máy giặt đời cũ không cần hệ điều hành?", en: "Why does an old washing machine not need an operating system?" }, dap: { vi: "Vì nó chỉ chạy một chương trình cố định ghi trong ROM.", en: "Because it runs only one fixed program stored in ROM." } },
          { cau: { vi: "Nêu hai đặc điểm của hệ điều hành di động.", en: "Give two features of mobile operating systems." }, dap: { vi: "Kết nối không dây; giao diện cảm ứng và cảm biến; tiện ích cá nhân…", en: "Wireless connections; a touch interface and sensors; personal utilities…" } },
          { cau: { vi: "Hệ điều hành nào là nguồn mở: Windows hay Linux?", en: "Which one is open source: Windows or Linux?" }, chon: ["Windows", "Linux"], dung: 1, dap: { vi: "Linux.", en: "Linux." } }
        ] } }
      ],
      giang: [
        ["Each group chooses a box. Answer in English if you can.", "Mỗi nhóm chọn một hộp. Trả lời bằng tiếng Anh nếu có thể."]
      ]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Vận dụng", en: "Apply what you have learnt" },
      khoi: [
        { so: [
          { vi: "Liệt kê các thiết bị trong gia đình em có hệ điều hành, ghi tên hệ điều hành (nếu tìm được).", en: "List the devices in your home that have an operating system and write the name of each system if you can find it." },
          { vi: "Tìm hiểu trên Internet: lịch sử UNIX và những hệ điều hành ra đời từ UNIX (macOS, Linux…). Ghi lại địa chỉ hai nguồn tin cậy em đã dùng.", en: "Search the Internet for the history of UNIX and the systems that came from it (macOS, Linux…). Write down two reliable sources you used." },
          { vi: "So sánh tính thân thiện của giao diện dòng lệnh và giao diện đồ hoạ trên một ví dụ cụ thể.", en: "Compare how user-friendly the command line and the GUI are, using one example." }
        ] }
      ],
      giang: [
        ["Choose one task and start it now. Finish it at home.", "Chọn một nhiệm vụ, bắt đầu ngay, về nhà làm tiếp."],
        ["When you search, use official websites and write down your sources.", "Khi tìm kiếm, dùng trang chính thức và ghi lại nguồn."]
      ]
    },
    /* 19 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "LINUX", hang: [
          { dap: "MOBILE", vt: 4, goiY: { vi: "Thiết bị … (di động): điện thoại, máy tính bảng.", en: "… devices: phones and tablets." } },
          { dap: "ICON", vt: 0, goiY: { vi: "Biểu tượng trên màn hình (tiếng Anh).", en: "A small picture on the screen that stands for a program or a file." } },
          { dap: "ANDROID", vt: 1, goiY: { vi: "Hệ điều hành di động của Google.", en: "Google's mobile operating system." } },
          { dap: "UNIX", vt: 0, goiY: { vi: "Hệ điều hành ra đời năm 1969, đa nhiệm, nhiều người dùng.", en: "A multitasking, multi-user OS that appeared in 1969." } },
          { dap: "XP", vt: 0, goiY: { vi: "Windows … (2001) có bản 64 bit.", en: "Windows … (2001) had a 64-bit version." } }
        ], loiKet: { vi: "LINUX – hệ điều hành nguồn mở do Linus Torvalds khởi xướng năm 1991.", en: "LINUX – the open-source OS that Linus Torvalds started in 1991." } } }
      ],
      giang: [
        ["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]
      ]
    },
    /* 20 */ { phut: 3,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ", en: "Key points" },
      khoi: [
        { ghiNho: [
          { vi: "Hệ điều hành ngày càng thân thiện: dòng lệnh → giao diện đồ hoạ → giọng nói, cảm ứng.", en: "Operating systems keep getting friendlier: command line → GUI → voice and touch." },
          { vi: "Windows: thương mại, phổ biến nhất trên máy tính cá nhân. Linux: nguồn mở, từ UNIX, là nền của Android.", en: "Windows: commercial and the most popular on PCs. Linux: open source, based on UNIX ideas, the base of Android." },
          { vi: "Hệ điều hành di động: kết nối không dây, cảm ứng, cảm biến, tiện ích cá nhân (iOS, Android).", en: "Mobile OSs: wireless connections, touch, sensors and personal utilities (iOS, Android)." },
          { vi: "Ứng dụng yêu cầu dịch vụ của hệ điều hành; hệ điều hành điều khiển phần cứng.", en: "Applications request services from the OS; the OS controls the hardware." }
        ] }
      ],
      giang: [
        ["Let's summarise the four key points.", "Cùng tổng kết bốn ý chính."]
      ]
    },
    /* 21 */ { phut: 1,
      hd: { vi: "Về nhà · Homework", en: "Homework" },
      tieu: { vi: "Nhiệm vụ về nhà", en: "Homework" },
      khoi: [
        { so: [
          { vi: "Hoàn thành phiếu học tập Bài 1 (Worksheet 1) và một nhiệm vụ Vận dụng.", en: "Finish Worksheet 1 and one Application task." },
          { vi: "Học thuộc 8 từ vựng của bài.", en: "Learn the 8 key words of the lesson." },
          { vi: "Chuẩn bị Bài 2. Thực hành sử dụng hệ điều hành.", en: "Prepare for Lesson 2. Practice: using an operating system." }
        ] }
      ],
      giang: [
        ["For homework, finish Worksheet 1 and learn the new words.", "Về nhà các em làm phiếu học tập Bài 1 và học từ mới."]
      ]
    },
    /* 22 */ { phut: 1,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 2. Thực hành sử dụng hệ điều hành.", en: "See you in Lesson 2. Practice: using an operating system." } }],
      giang: [["Thank you, everyone. See you next lesson.", "Cảm ơn cả lớp. Hẹn gặp lại bài sau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"l": [["Talk to your partner for one minute.", "Nói với bạn bên cạnh trong một phút."]], "t": [["smart TV", "/smɑːt ˌtiː ˈviː/", "ti vi thông minh"]], "m": "Ghi tên thiết bị và hệ điều hành HS kể thành hai cột trên bảng; dùng lại ở slide 12."}, "7": {"q": [["Which is easier for beginners, typing commands or clicking icons? Why?", "Với người mới, gõ lệnh hay bấm biểu tượng dễ hơn? Vì sao?", "Clicking icons, because you do not need to remember commands (bấm biểu tượng, không cần nhớ lệnh)."]], "t": [["command line", "/kəˈmɑːnd laɪn/", "dòng lệnh"], ["icon", "/ˈaɪkɒn/", "biểu tượng"]], "m": "Nếu có máy, mở cửa sổ cmd gõ lệnh dir để HS thấy giao diện dòng lệnh vẫn còn dùng."}, "8": {"l": [["Read the table and find the version with the Start button.", "Đọc bảng và tìm phiên bản có nút Start."]], "t": [["version", "/ˈvɜːʃn/", "phiên bản"], ["plug and play", "/plʌɡ ən pleɪ/", "cắm là chạy"]], "m": "Hỏi HS máy ở nhà, phòng máy đang dùng phiên bản Windows nào để nối bài với thực tế."}, "9": {"g": [["Linux is open source, so anyone can read and change its code.", "Linux là mã nguồn mở, ai cũng có thể đọc và sửa mã."], ["Android is built on the Linux kernel.", "Android được xây dựng trên nhân Linux."]], "q": [["Why do many servers use Linux?", "Vì sao nhiều máy chủ dùng Linux?", "It is free, stable and open source (miễn phí, ổn định, mã nguồn mở)."]], "t": [["open source", "/ˌəʊpən ˈsɔːs/", "mã nguồn mở"], ["kernel", "/ˈkɜːnl/", "nhân (hệ điều hành)"], ["multi-user", "/ˌmʌlti ˈjuːzə/", "nhiều người dùng"]], "m": "Vẽ cây phả hệ đơn giản UNIX → Linux → Android lên bảng."}, "10": {"q": [["How many years ago did Ubuntu appear?", "Ubuntu ra đời cách đây bao nhiêu năm?", "Năm hiện tại trừ 2004; để chương trình tính."]], "m": "Cho HS sửa một năm sai để thấy chương trình sắp xếp lại."}, "11": {"l": [["Hands up for true, hands down for false.", "Giơ tay nếu đúng, bỏ tay xuống nếu sai."]]}, "12": {"g": [["Mobile operating systems save battery and work well with touch screens.", "Hệ điều hành di động tiết kiệm pin và hợp với màn hình cảm ứng."]], "t": [["touch screen", "/tʌtʃ skriːn/", "màn hình cảm ứng"], ["wireless", "/ˈwaɪələs/", "không dây"]], "m": "Dùng danh sách thiết bị HS kể ở slide 5 để tìm ví dụ cho từng đặc điểm."}, "13": {"g": [["iOS runs only on Apple devices. Android runs on phones from many companies.", "iOS chỉ chạy trên thiết bị Apple. Android chạy trên điện thoại của nhiều hãng."]], "q": [["Which one lets you install apps from outside the official store more easily?", "Hệ điều hành nào cho cài ứng dụng ngoài kho chính thức dễ hơn?", "Android (nhưng cần cẩn thận vì dễ nhiễm mã độc)."]], "t": [["app store", "/ˈæp stɔː/", "kho ứng dụng"]], "m": "Tránh để HS tranh luận hãng nào tốt hơn; tập trung vào khác biệt và an toàn khi cài ứng dụng."}, "14": {"g": [["Hardware is at the bottom, the operating system in the middle, and applications at the top.", "Phần cứng ở dưới, hệ điều hành ở giữa, ứng dụng ở trên cùng."]], "t": [["hardware", "/ˈhɑːdweə/", "phần cứng"], ["application", "/ˌæplɪˈkeɪʃn/", "ứng dụng"], ["layer", "/ˈleɪə/", "tầng, lớp"]], "m": "Ví dụ dễ hiểu: ứng dụng như khách gọi món, hệ điều hành như người phục vụ, phần cứng như nhà bếp."}, "15": {"q": [["Who actually writes the file to the disk, the app or the OS?", "Ai thật sự ghi tệp xuống đĩa, ứng dụng hay hệ điều hành?", "The operating system (hệ điều hành)."]], "m": "Cho HS đọc to từng dòng yêu cầu và trả lời như một vở kịch ngắn hai vai."}, "16": {"g": [["Today operating systems include AI, such as voice assistants and face unlock.", "Ngày nay hệ điều hành có AI, như trợ lí giọng nói và mở khoá bằng khuôn mặt."]], "t": [["virtual assistant", "/ˌvɜːtʃuəl əˈsɪstənt/", "trợ lí ảo"]], "m": "Nếu có điện thoại, cho HS thử ra lệnh tiếng Anh với trợ lí ảo: Set an alarm for 6 a.m."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "18": {"l": [["Choose one task and finish it at home.", "Chọn một nhiệm vụ và hoàn thành ở nhà."]]}, "20": {"q": [["How have operating systems become friendlier?", "Hệ điều hành đã thân thiện hơn như thế nào?", "From command line to GUI, then voice and touch (dòng lệnh → đồ hoạ → giọng nói, cảm ứng)."]], "m": "Gọi 2–3 HS nói một câu tóm tắt bằng tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
