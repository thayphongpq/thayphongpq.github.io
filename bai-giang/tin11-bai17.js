/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 17. Quản trị cơ sở dữ liệu trên máy tính · 2 tiết (90 phút) · Chủ đề 6. Thực hành tạo và khai thác cơ sở dữ liệu
   Nguồn: SGK Tin học 11 KNTT, trang 81–85 (qua trang tóm tắt tin-hoc/tin11-bai17.html). Chưa đối chiếu với tệp PowerPoint Bài 17 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11). Các hình MySQL/HeidiSQL là sơ đồ giản lược của trang web, không phải ảnh chụp màn hình.
   Thầy kiểm tra giúp: số tiết (soạn 2 tiết); slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI) là mở rộng; tiết 2 cần phòng máy đã cài MySQL và HeidiSQL (slide 15).
   Hai chương trình Python dùng SQLite trong trang để mô phỏng phần mềm khách dòng lệnh và so sánh tìm kiếm; không phải MySQL thật.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai17/. */
window.BAI_GIANG = {
  ma: "tin11-bai17",
  tieuDe: { vi: "Bài 17. Quản trị cơ sở dữ liệu trên máy tính", en: "Lesson 17. Managing a database on the computer" },
  tomTat: "../tin-hoc/tin11-bai17.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Phòng máy đã cài MySQL Community và HeidiSQL (hoặc bộ cài để HS cài), ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "A computer lab with MySQL Community and HeidiSQL installed (or the installers), TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Tài khoản kết nối MySQL cho HS; phiếu từ vựng và Worksheet 17 (Phụ lục 2, 3).", en: "MySQL login details for Ss; the vocabulary handout and Worksheet 17 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn lại Bài 13, 14: bảng, khoá, câu lệnh SELECT.", en: "Review Lessons 13 and 14: tables, keys, SELECT." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 17 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên các nút trong HeidiSQL. Lớp khá: Mức 3 – HS hướng dẫn bạn kết nối HeidiSQL bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en, để giao diện HeidiSQL bằng tiếng Anh.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 17 in English. New classes: Level 1 – only the word list and the button names in HeidiSQL. Stronger classes: Level 3 – Ss guide a partner through connecting HeidiSQL in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column, with HeidiSQL in English." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 17; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "manual", am: "/ˈmænjuəl/", nghia: "thủ công (bằng tay)", cau: "Manual record keeping on paper is slow." },
        { tu: "server", am: "/ˈsɜːvə(r)/", nghia: "máy chủ, phần mềm chủ", cau: "The MySQL server stores the databases." },
        { tu: "client", am: "/ˈklaɪənt/", nghia: "phần mềm khách", cau: "HeidiSQL is a client that sends queries to the server." },
        { tu: "open-source", am: "/ˌəʊpən ˈsɔːs/", nghia: "nguồn mở", cau: "MySQL is free and open-source." },
        { tu: "connect", am: "/kəˈnekt/", nghia: "kết nối", cau: "Connect to 127.0.0.1 on port 3306." },
        { tu: "session", am: "/ˈseʃn/", nghia: "phiên (làm việc)", cau: "Click New to create a session." },
        { tu: "port", am: "/pɔːt/", nghia: "cổng (mạng)", cau: "MySQL listens on port 3306." },
        { tu: "command line", am: "/kəˈmɑːnd laɪn/", nghia: "dòng lệnh", cau: "mysql.exe is a command-line client." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "So sánh", en: "Comparing" }, mau: ["Searching on a computer is much faster than turning pages by hand.", "HeidiSQL is easier to use than the command line."] },
          { chucNang: { vi: "Hướng dẫn từng bước", en: "Giving instructions" }, mau: ["First, click New. Then type 127.0.0.1 as the host.", "Enter the user name root and your password, then click Open."] },
          { chucNang: { vi: "Mô tả phần mềm", en: "Describing software" }, mau: ["MySQL is a free, open-source relational DBMS.", "HeidiSQL is a client with a graphical interface."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi gõ và đọc kết quả câu lệnh trong cửa sổ mô phỏng phần mềm khách, khi đọc các nút, thẻ của HeidiSQL và khi hướng dẫn bạn kết nối.", en: "Ss use English when they type commands and read results in the simulated command-line client, when they read HeidiSQL buttons and tabs and when they guide a partner to connect." }
      },
      c4: {
        content: { vi: "Lợi ích của quản trị CSDL trên máy tính; hệ QTCSDL MySQL và mô hình khách – chủ; phần mềm khách mysql.exe và HeidiSQL; cài đặt, kết nối.", en: "Benefits of managing databases on computers; the MySQL DBMS and the client–server model; the clients mysql.exe and HeidiSQL; installing and connecting." },
        communication: { vi: "Dùng mẫu câu ở mục b để so sánh, hướng dẫn từng bước, mô tả phần mềm.", en: "Use the frames in b) to compare, give step-by-step instructions and describe software." },
        cognition: { vi: "So sánh quản lí thủ công với quản lí trên máy tính; phân biệt phần mềm chủ và phần mềm khách; chọn hệ QTCSDL theo tiêu chí.", en: "Compare manual and computer management; tell server and client software apart; choose a DBMS by criteria." },
        culture: { vi: "Trân trọng phần mềm nguồn mở và cộng đồng chia sẻ; tải phần mềm từ trang chính thức; giữ kín mật khẩu root.", en: "Value open-source software and its community; download software from official sites; keep the root password secret." }
      },
      phieu: {
        tomTat: [
          "Managing a database on a computer is fast, accurate, convenient and safe: data can be updated and searched quickly, the DBMS checks data types and keys, many people can share it, and there are accounts, rights and backups.",
          "MySQL is a free, open-source relational DBMS that uses SQL. It is light and fast, suits small and large problems and runs on Windows, Linux, macOS and Unix.",
          "MySQL works in a client–server model: the server (mysqld) runs as a service, stores the databases and runs queries; a client such as mysql.exe sends queries and shows the results.",
          "HeidiSQL is a free, open-source client with a graphical interface. To connect, create a session with host 127.0.0.1, port 3306, user root and the password set during installation."
        ],
        viDu: {
          de: "Write the commands to read the whole nhacsi table in the mymusic database from the MySQL command line.",
          buoc: [
            "Step 1 – Log in: mysql -u root -p, then type the password.",
            "Step 2 – Choose the database: USE mymusic;",
            "Step 3 – Read the table: SELECT * FROM nhacsi; (or, without USE: SELECT * FROM mymusic.nhacsi;)"
          ]
        },
        cau: [
          { loai: "chon", de: "Which program is the MySQL server?", chon: ["mysql.exe", "HeidiSQL", "mysqld", "Notepad"], dung: 2, dap: "C. mysqld." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["server", "phần mềm chủ"], ["client", "phần mềm khách"], ["session", "phiên"], ["port", "cổng"]], dap: "1 – phần mềm chủ; 2 – phần mềm khách; 3 – phiên; 4 – cổng." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "HeidiSQL can store databases without a MySQL server.", dung: false }, { en: "MySQL is free and open-source.", dung: true }, { en: "127.0.0.1 means the computer you are using.", dung: true }, { en: "In mysql.exe, a command can end without a semicolon.", dung: false }], dap: "F – T – T – F." },
          { loai: "tinh", de: "A school has 1 200 students. A clerk needs about 30 seconds to find one student's card by hand. How long would it take to look up all students by hand, in hours?", dap: "1 200 × 30 = 36 000 seconds = 10 hours (a query takes well under a second)." },
          { loai: "giaiThich", de: "Explain in English why HeidiSQL cannot open a connection if the MySQL server is not running.", dap: "HeidiSQL is only a client: it does not store any databases. It sends queries to the server, so if no server is running, there is nothing to connect to." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 17."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được lợi ích của quản trị CSDL trên máy tính so với quản lí thủ công.", en: "Explains the benefits of computer database management over manual work." },
          { vi: "Nêu được đặc điểm của MySQL, mô hình khách – chủ; phân biệt mysql.exe với HeidiSQL.", en: "Describes MySQL and the client–server model; tells mysql.exe and HeidiSQL apart." },
          { vi: "Cài đặt (hoặc kết nối) được HeidiSQL tới máy chủ MySQL.", en: "Installs (or connects) HeidiSQL to a MySQL server." }
        ],
        ngonNgu: [
          { vi: "Dùng First, Then, Finally để hướng dẫn các bước kết nối.", en: "Uses First, Then and Finally to give the connection steps." },
          { vi: "Dùng đúng server, client, connect, session.", en: "Uses server, client, connect and session correctly." }
        ],
        exit: [
          { vi: "Nêu hai lợi ích của quản trị CSDL trên máy tính.", en: "Give two benefits of managing a database on a computer." },
          { vi: "Viết câu lệnh đọc toàn bộ bảng nhacsi của CSDL mymusic.", en: "Write a command to read the whole nhacsi table of mymusic." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: sổ sách hay máy tính?", en: "Warm-up: paper or computer?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; so sánh quản lí thủ công với quản lí bằng CSDL.", en: "Know the objectives; meet the key words; compare manual and database management." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; bảng so sánh thủ công – máy tính; trò ghép thẻ.", en: "Objectives; the 8-word list; the manual–computer comparison; the matching game." },
        sanPham: { vi: "Bảng so sánh của nhóm; kết quả ghép thẻ.", en: "The groups' comparison tables; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Compare keeping marks in a notebook with keeping them in a database.", "So sánh ghi điểm trong sổ với lưu trong CSDL."]] },
          thucHien: { vi: "Nhóm so sánh theo bốn tiêu chí; chơi ghép thẻ.", en: "Groups compare by four criteria; they play the matching game.", noi: [["Use the four rows of the table.", "Dùng bốn dòng của bảng."]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["Which is faster? Which is safer?", "Cách nào nhanh hơn? An toàn hơn?"]] },
          ketLuan: { vi: "GV dẫn vào bài: quản lí trên máy tính nhanh, chính xác, tiện, an toàn.", en: "T leads in: computer management is fast, accurate, convenient and safe.", noi: [["Fast, accurate, shared and safe.", "Nhanh, chính xác, dùng chung, an toàn."]] }
        } },
      { ten: { vi: "Lợi ích của quản trị CSDL trên máy tính; hệ QTCSDL MySQL", en: "Benefits of computer database management; MySQL" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nêu được lợi ích; nêu đặc điểm MySQL và mô hình khách – chủ; đọc được các câu lệnh cơ bản trong mysql.exe.", en: "Give the benefits; describe MySQL and the client–server model; read basic commands in mysql.exe." },
        noiDung: { vi: "Hoạt động 1 và bốn lợi ích; chương trình so sánh tìm kiếm; Hoạt động 2, MySQL và mô hình khách – chủ; cửa sổ lệnh; Đúng/Sai.", en: "Activity 1 and four benefits; the search comparison program; Activity 2, MySQL and the client–server model; the command line; true/false." },
        sanPham: { vi: "Ví dụ thực tế của nhóm; kết quả chương trình.", en: "The groups' real-life examples; the program output." },
        toChuc: {
          chuyenGiao: { vi: "GV giao Hoạt động 1 (slide 7), giao chạy chương trình (slide 8), giao Hoạt động 2 và giảng MySQL (slide 9), giảng cửa sổ lệnh (slide 10).", en: "T sets Activity 1 (slide 7), sets the program (slide 8), sets Activity 2 and explains MySQL (slide 9) and explains the command line (slide 10).", noi: [["Give a real example: a bank, a school or a supermarket.", "Nêu ví dụ thực tế: ngân hàng, trường học hay siêu thị."]] },
          thucHien: { vi: "Nhóm nêu ví dụ; HS chạy chương trình với các mã khác nhau.", en: "Groups give examples; Ss run the program with different codes.", noi: [["Try HS00001 and HS49999.", "Thử HS00001 và HS49999."]] },
          baoCao: { vi: "Nhóm trình bày ví dụ; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups present examples; the class plays true/false (slide 11).", noi: [["What does the bank gain from its database?", "Ngân hàng được lợi gì từ CSDL?"]] },
          ketLuan: { vi: "GV chốt: bốn lợi ích; MySQL miễn phí, nguồn mở, khách – chủ.", en: "T concludes: four benefits; MySQL is free, open-source and client–server.", noi: [["The server stores; the client asks.", "Máy chủ lưu; phần mềm khách hỏi."]] }
        } },
      { ten: { vi: "Phần mềm HeidiSQL; cài đặt và kết nối", en: "HeidiSQL; installing and connecting" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Biết đặc điểm HeidiSQL; kết nối HeidiSQL tới MySQL; nhận biết ba vùng của cửa sổ làm việc.", en: "Know HeidiSQL; connect HeidiSQL to MySQL; recognise the three areas of the main window." },
        noiDung: { vi: "Chương trình mô phỏng phần mềm khách dòng lệnh; HeidiSQL và hộp thoại phiên; cửa sổ làm việc; thực hành cài đặt, kết nối; AI.", en: "The simulated command-line client; HeidiSQL and the session dialog; the main window; installing and connecting; AI." },
        sanPham: { vi: "Kết quả chương trình; HeidiSQL kết nối thành công, thấy các CSDL hệ thống.", en: "The program output; HeidiSQL connected, showing the system databases." },
        toChuc: {
          chuyenGiao: { vi: "GV giao chạy chương trình (slide 12), giảng HeidiSQL và kết nối (slide 13), giảng cửa sổ làm việc (slide 14), giao thực hành (slide 15), bàn về AI (slide 16).", en: "T sets the program (slide 12), explains HeidiSQL and connecting (slide 13), explains the main window (slide 14), sets the hands-on work (slide 15) and discusses AI (slide 16).", noi: [["First click New, then type the host, user and password.", "Trước hết nháy Mới, rồi gõ máy chủ, người dùng, mật khẩu."]] },
          thucHien: { vi: "HS chạy chương trình; cài (hoặc mở) HeidiSQL, kết nối MySQL theo cặp.", en: "Ss run the program; install (or open) HeidiSQL and connect to MySQL in pairs.", noi: [["Help your partner in English.", "Hướng dẫn bạn bằng tiếng Anh."]] },
          baoCao: { vi: "Các cặp báo kết quả kết nối; GV hỗ trợ cặp gặp lỗi.", en: "Pairs report their connection; T helps pairs with errors.", noi: [["Can you see information_schema?", "Em có thấy information_schema không?"]] },
          ketLuan: { vi: "GV chốt: HeidiSQL là phần mềm khách đồ hoạ; cần máy chủ MySQL đang chạy và tài khoản hợp lệ.", en: "T concludes: HeidiSQL is a graphical client; it needs a running MySQL server and a valid account.", noi: [["No server, no connection.", "Không có máy chủ thì không kết nối được."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ MYSQL.", en: "A 6-box game; the MYSQL crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá MYSQL.", en: "Mystery box answers; the keyword MYSQL." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; vận dụng SGK (tìm hiểu thêm MySQL, HeidiSQL); chuẩn bị Bài 18.", en: "Key points; the textbook application (learning more about MySQL and HeidiSQL); preparing for Lesson 18." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 18 (slide 20).", en: "T comments and asks Ss to prepare Lesson 18 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 6. Thực hành tạo và khai thác cơ sở dữ liệu", en: "Topic 6. Practice: creating and using a database" },
      tieu: { vi: "Bài 17. Quản trị cơ sở dữ liệu trên máy tính", en: "Lesson 17. Managing a database on the computer" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we start Topic 6: from now on we build a real database on the computer.", "Chào cả lớp. Hôm nay ta bắt đầu Chủ đề 6: từ giờ ta xây CSDL thật trên máy tính."],
        ["Lesson 17: managing a database on the computer, with MySQL and HeidiSQL.", "Bài 17: Quản trị CSDL trên máy tính, với MySQL và HeidiSQL."]
      ],
      lenh: [["Open your textbooks to page 81, please.", "Các em mở sách trang 81."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết lợi ích của việc quản trị CSDL trên máy tính.", en: "Know the benefits of managing a database on a computer." },
          { vi: "Làm quen với hệ QTCSDL MySQL và mô hình khách – chủ.", en: "Get to know the MySQL DBMS and the client–server model." },
          { vi: "Làm quen với phần mềm HeidiSQL, kết nối được tới máy chủ MySQL.", en: "Get to know HeidiSQL and connect it to a MySQL server." }
        ] }
      ],
      giang: [["These two programs are our tools for the rest of the topic.", "Hai phần mềm này là công cụ của ta suốt chủ đề."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Tải phần mềm từ trang chính thức, cài đặt, kết nối phần mềm khách tới máy chủ; giữ an toàn mật khẩu root.", en: "Download software from official sites, install it, connect a client to a server; keep the root password safe." }],
            [{ vi: "AI", en: "AI" }, { vi: "Dùng AI để đọc hiểu thông báo lỗi kết nối, nhưng không đưa mật khẩu cho AI.", en: "Use AI to understand connection error messages, but never give AI your password." }]
          ] } }
      ],
      giang: [["Today you install and connect real software.", "Hôm nay các em cài đặt và kết nối phần mềm thật."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["manual", "/ˈmænjuəl/", "thủ công"],
            ["server", "/ˈsɜːvə(r)/", "máy chủ, phần mềm chủ"],
            ["client", "/ˈklaɪənt/", "phần mềm khách"],
            ["open-source", "/ˌəʊpən ˈsɔːs/", "nguồn mở"],
            ["connect", "/kəˈnekt/", "kết nối"],
            ["session", "/ˈseʃn/", "phiên làm việc"],
            ["port", "/pɔːt/", "cổng (mạng)"],
            ["command line", "/kəˈmɑːnd laɪn/", "dòng lệnh"]
          ] } }
      ],
      tu: [["client", "/ˈklaɪənt/", "phần mềm khách"], ["session", "/ˈseʃn/", "phiên"]],
      giang: [["MySQL can be read “my S-Q-L” or “my sequel”. Client rhymes with giant.", "MySQL đọc là “mai ét-kiu-eo” hoặc “mai si-quồ”. Client đọc gần giống “giant”."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Sổ sách hay máy tính?", en: "Paper or computer?" },
      khoi: [
        { p: { vi: "Nhớ lại bài toán quản lí điểm, quản lí bản thu âm (Bài 10–15). So sánh cập nhật, chỉnh sửa dữ liệu khi quản lí thủ công với khi dùng CSDL trên máy tính.", en: "Remember the marks and recordings problems (Lessons 10–15). Compare updating data by hand with using a database on a computer." } },
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "Thủ công", en: "Manual" }, { vi: "CSDL trên máy tính", en: "Database on a computer" }],
          hang: [
            [{ vi: "Thêm, sửa, xoá", en: "Add, change, delete" }, { vi: "Tìm trang, gạch xoá; sửa một tên phải sửa mọi chỗ", en: "Find the page, cross out; fix a name everywhere" }, { vi: "Gõ lại một lần, mọi nơi được cập nhật", en: "Type it once; it changes everywhere" }],
            [{ vi: "Độ chính xác", en: "Accuracy" }, { vi: "Dễ ghi nhầm, quên cập nhật", en: "Easy to write wrongly or forget" }, { vi: "Kiểm soát kiểu dữ liệu, khoá, ràng buộc", en: "Checks types, keys and constraints" }],
            [{ vi: "Tìm kiếm, thống kê", en: "Search, statistics" }, { vi: "Lật từng trang, rất lâu", en: "Turn every page, very slow" }, { vi: "Gần như tức thì", en: "Almost instant" }],
            [{ vi: "An toàn", en: "Safety" }, { vi: "Dễ rách, mất; ai cầm sổ cũng đọc được", en: "Can tear or get lost; anyone can read it" }, { vi: "Tài khoản, phân quyền, sao lưu", en: "Accounts, rights, backups" }]
          ] } }
      ],
      giang: [["Searching on a computer is much faster than turning pages by hand.", "Tìm trên máy tính nhanh hơn nhiều so với lật từng trang."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["manual", "thủ công"],
          ["server", "máy chủ"],
          ["client", "phần mềm khách"],
          ["open-source", "nguồn mở"],
          ["connect", "kết nối"],
          ["port", "cổng"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Lợi ích của quản trị CSDL trên máy tính", en: "Period 1 · 1. Benefits of databases on computers" },
      tieu: { vi: "Hoạt động 1. Vì sao chuyển sang máy tính?", en: "Activity 1. Why move to computers?" },
      khoi: [
        { p: { vi: "Trước đây mọi dữ liệu đều ghi trên giấy: sổ điểm, sổ mượn sách, sổ theo dõi hàng hoá, phiếu gửi tiền… Dữ liệu càng lớn, càng vất vả, chậm và dễ nhầm.", en: "In the past, all data was on paper: mark books, library loan books, stock books, bank slips… The more data, the harder, slower and more error-prone it was." } },
        { cot: [
          [{ ds: [
            { vi: "**Nhanh chóng, kịp thời**: cập nhật, tìm kiếm, thống kê dữ liệu rất lớn trong thời gian ngắn.", en: "**Fast and timely**: update, search and count huge amounts of data in a short time." },
            { vi: "**Chính xác**: hệ QTCSDL kiểm soát kiểu dữ liệu, khoá chính, khoá ngoài, giữ dữ liệu nhất quán.", en: "**Accurate**: the DBMS checks data types, primary and foreign keys, keeping data consistent." }
          ] }],
          [{ ds: [
            { vi: "**Tiện lợi, dùng chung**: nhiều người cùng khai thác, kể cả từ xa (ngân hàng trực tuyến, ATM, đặt vé máy bay).", en: "**Convenient and shared**: many people use it, even remotely (online banking, ATMs, flight booking)." },
            { vi: "**An toàn, bảo mật**: tài khoản, phân quyền, sao lưu và phục hồi.", en: "**Safe and secure**: accounts, rights, backup and restore." }
          ] }]
        ] }
      ],
      giang: [["Fast, accurate, shared and safe: four benefits.", "Nhanh, chính xác, dùng chung, an toàn: bốn lợi ích."]],
      hoiGV: [["Give a real example and its benefit.", "Nêu một ví dụ thực tế và lợi ích của nó.", "Ngân hàng: rút tiền ở mọi cây ATM, số dư cập nhật ngay; trường học: sổ điểm điện tử tự tính trung bình; siêu thị: quét mã vạch, biết hàng tồn; bệnh viện: bệnh án điện tử."]]
    },
    /* 8 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: lật sổ hay truy vấn? (Python + SQLite)", en: "Hands-on: turning pages or querying? (Python + SQLite)" },
      khoi: [
        { so: [
          { vi: "Chương trình tạo CSDL 50 000 học sinh (mã HS00001 đến HS50000) và tạo chỉ mục cho cột mã.", en: "The program makes a database of 50,000 students (codes HS00001 to HS50000) and indexes the code column." },
          { vi: "Gõ một mã học sinh. Chương trình cho biết nếu tìm bằng tay phải lật bao nhiêu thẻ, còn máy tìm mất bao lâu. Lần đầu có thể chờ vài giây để nạp SQLite.", en: "Type a student code. The program tells you how many cards you would check by hand and how long the computer takes. The first run may take a few seconds to load SQLite." }
        ] },
        { py: "import sqlite3, time\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE hocsinh (Ma CHAR(7), Ten VARCHAR(30))\")\ndb.executemany(\"INSERT INTO hocsinh VALUES (?, ?)\",\n    ((\"HS%05d\" % i, \"Student \" + str(i)) for i in range(1, 50001)))\ndb.execute(\"CREATE INDEX idx_ma ON hocsinh (Ma)\")\n\nma = input(\"Student code: \").strip().upper()\nbat_dau = time.perf_counter()\nkq = db.execute(\"SELECT Ten FROM hocsinh WHERE Ma = ?\", (ma,)).fetchone()\nms = (time.perf_counter() - bat_dau) * 1000\n\nif kq:\n    print(\"Found:\", kq[0])\n    print(\"By hand you would check about\", int(ma[2:]), \"cards.\")\nelse:\n    print(\"No student with code\", ma)\nprint(\"Computer: less than\", max(1, round(ms + 0.5)), \"millisecond(s).\")", vao: "HS37421" },
        { hoi: { cau: { vi: "Nếu mỗi thẻ mất 2 giây, tìm bằng tay mã HS37421 mất khoảng bao lâu?", en: "If each card takes 2 seconds, how long does finding HS37421 by hand take?" }, chon: [{ vi: "Khoảng 2 phút", en: "About 2 minutes" }, { vi: "Khoảng 21 giờ", en: "About 21 hours" }, { vi: "Khoảng 2 ngày", en: "About 2 days" }], dung: 1, giai: { vi: "37 421 × 2 = 74 842 giây ≈ 20,8 giờ.", en: "37,421 × 2 = 74,842 seconds ≈ 20.8 hours." } } }
      ],
      giang: [["An index works like the alphabet tabs on a phone book.", "Chỉ mục giống các nấc chữ cái ở mép cuốn danh bạ."]],
      lenh: [["Try HS00001, then HS49999.", "Thử HS00001, rồi HS49999."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2a) Hệ QTCSDL MySQL", en: "Period 1 · 2a) The MySQL DBMS" },
      tieu: { vi: "Hoạt động 2 và mô hình khách – chủ", en: "Activity 2 and the client–server model" },
      khoi: [
        { p: { vi: "Tìm “hệ quản trị CSDL phổ biến”. Chọn hệ QTCSDL nào nếu cần: nhiều người dùng và miễn phí? Thương mại: Oracle, SQL Server, IBM DB2. Nguồn mở, miễn phí: **MySQL**, PostgreSQL, MariaDB, SQLite.", en: "Search for “popular DBMSs”. Which one would you choose if it must be widely used and free? Commercial: Oracle, SQL Server, IBM DB2. Free and open-source: **MySQL**, PostgreSQL, MariaDB, SQLite." } },
        { cot: [
          [{ ds: [
            { vi: "MySQL là hệ QTCSDL **quan hệ**, dùng **SQL**; nguồn mở, miễn phí.", en: "MySQL is a **relational** DBMS using **SQL**; free and open-source." },
            { vi: "Gọn nhẹ, nhanh, nhất quán và an ninh; hợp với bài toán nhỏ và lớn, cả ứng dụng Internet.", en: "Light, fast, consistent and secure; suits small and large problems, including Internet apps." },
            { vi: "Chạy trên Windows, Linux, macOS, Unix.", en: "Runs on Windows, Linux, macOS and Unix." },
            { vi: "**Phần mềm chủ** (mysqld) chạy thường trực như một dịch vụ, lưu CSDL, thực hiện truy vấn. **Phần mềm khách** gửi truy vấn, nhận kết quả, tại chỗ hoặc từ xa.", en: "The **server** (mysqld) runs as a service, stores databases and runs queries. A **client** sends queries and gets results, locally or remotely." }
          ] }],
          [{ hinh: "tin11-bai17/tin11-h17-1.svg", alt: "Máy chủ MySQL và các phần mềm khách", chu: { vi: "Minh hoạ: máy chủ MySQL và các phần mềm khách", en: "Illustration: the MySQL server and its clients" } }]
        ] }
      ],
      giang: [["The server stores and answers; the client asks. Like a library desk and its readers.", "Máy chủ lưu và trả lời; phần mềm khách hỏi. Giống quầy thư viện và bạn đọc."]],
      hoiGV: [["Why does the textbook choose MySQL?", "Vì sao SGK chọn MySQL?", "Miễn phí, nguồn mở, rất nhiều người dùng, cộng đồng lớn nên dễ tìm tài liệu."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · Cài đặt và cửa sổ lệnh", en: "Period 1 · Installing and the command line" },
      tieu: { vi: "Cài MySQL và làm việc qua mysql.exe", en: "Installing MySQL and using mysql.exe" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Tải **MySQL Community** (miễn phí) từ trang chính thức, chọn bản đúng hệ điều hành.", en: "Download **MySQL Community** (free) from the official site, for your operating system." },
            { vi: "Khi cài phải đặt mật khẩu cho **root** (toàn quyền) và ghi nhớ.", en: "Set a password for **root** (all rights) during installation and remember it." },
            { vi: "Máy chủ chạy như dịch vụ, mặc định ở **cổng 3306**.", en: "The server runs as a service, by default on **port 3306**." }
          ] }],
          [{ ds: [
            { vi: "`mysql -u root -p` – đăng nhập với người dùng root, nhập mật khẩu.", en: "`mysql -u root -p` – log in as root and type the password." },
            { vi: "`SHOW DATABASES;` – xem các CSDL.", en: "`SHOW DATABASES;` – list the databases." },
            { vi: "`USE mymusic;` – chọn CSDL.", en: "`USE mymusic;` – choose a database." },
            { vi: "`SELECT * FROM nhacsi;` – đọc toàn bộ bảng.", en: "`SELECT * FROM nhacsi;` – read the whole table." },
            { vi: "Mỗi câu kết thúc bằng **;** rồi Enter.", en: "End every command with **;** and press Enter." }
          ] }]
        ] }
      ],
      giang: [["First log in, then choose the database, then query.", "Trước hết đăng nhập, rồi chọn CSDL, rồi truy vấn."]],
      hoiGV: [["How else can we read nhacsi without USE?", "Không dùng USE thì đọc bảng nhacsi thế nào?", "SELECT * FROM mymusic.nhacsi;"]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "MySQL là phần mềm nguồn mở, miễn phí.", en: "MySQL is free and open-source.", dung: true },
          { vi: "Phần mềm khách lưu trữ các CSDL.", en: "The client stores the databases.", dung: false, giai: { vi: "Máy chủ (mysqld) lưu CSDL; phần mềm khách chỉ gửi truy vấn.", en: "The server (mysqld) stores databases; the client only sends queries." } },
          { vi: "Mặc định máy chủ MySQL nhận kết nối ở cổng 3306.", en: "By default the MySQL server uses port 3306.", dung: true },
          { vi: "Người dùng root có ít quyền nhất.", en: "The root user has the fewest rights.", dung: false, giai: { vi: "root có toàn quyền.", en: "root has all rights." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { them: true, phut: 6,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: mô phỏng phần mềm khách dòng lệnh", en: "Hands-on: a simulated command-line client" },
      khoi: [
        { so: [
          { vi: "Chương trình giả lập cửa sổ `mysql>`: mỗi dòng ở ô Dữ liệu vào là một câu lệnh. Câu không có **;** ở cuối sẽ chờ dòng sau (dấu nhắc `->`).", en: "The program imitates the `mysql>` window: each line in the input box is one command. A command without **;** waits for the next line (prompt `->`)." },
          { vi: "Thử thêm: `SELECT tenNhacsi FROM nhacsi WHERE idNhacsi = 2;`, hoặc bỏ dấu ; ở một dòng.", en: "Also try: `SELECT tenNhacsi FROM nhacsi WHERE idNhacsi = 2;`, or remove the ; from one line." }
        ] },
        { py: "import sqlite3\nmay_chu = {\"mymusic\": sqlite3.connect(\":memory:\")}   # CSDL trên \"máy chủ\"\nm = may_chu[\"mymusic\"]\nm.execute(\"CREATE TABLE nhacsi (idNhacsi INT PRIMARY KEY, tenNhacsi VARCHAR(64))\")\nm.executemany(\"INSERT INTO nhacsi VALUES (?, ?)\",\n    [(1, \"Do Nhuan\"), (2, \"Van Cao\"), (3, \"Hoang Viet\"), (4, \"Nguyen Tai Tue\")])\n\ndang_dung = None\ncau = \"\"\nwhile True:\n    try:\n        dong = input(\"mysql> \" if cau == \"\" else \"    -> \")\n    except EOFError:\n        break\n    cau += \" \" + dong\n    if not cau.strip().endswith(\";\"):\n        continue                       # chưa có dấu ; thì chờ dòng sau\n    lenh = cau.strip().rstrip(\";\").strip()\n    cau = \"\"\n    if lenh.upper() == \"SHOW DATABASES\":\n        for ten in may_chu: print(\"|\", ten)\n    elif lenh.upper().startswith(\"USE \"):\n        dang_dung = lenh[4:].strip()\n        print(\"Database changed\")\n    elif dang_dung is None:\n        print(\"ERROR: No database selected\")\n    else:\n        try:\n            dong_kq = may_chu[dang_dung].execute(lenh).fetchall()\n        except sqlite3.Error as loi:\n            print(\"ERROR:\", loi)\n            continue\n        for d in dong_kq: print(\"|\", \" | \".join(str(x) for x in d), \"|\")\n        print(len(dong_kq), \"row(s) in set\")", vao: "SHOW DATABASES;\nUSE mymusic;\nSELECT * FROM nhacsi;" },
        { hoi: { cau: { vi: "Nếu bỏ dòng `USE mymusic;` thì câu SELECT báo gì?", en: "If we remove `USE mymusic;`, what does SELECT report?" }, chon: [{ vi: "4 rows in set", en: "4 rows in set" }, { vi: "ERROR: No database selected", en: "ERROR: No database selected" }, { vi: "Database changed", en: "Database changed" }], dung: 1, giai: { vi: "Chưa chọn CSDL thì không biết bảng nhacsi ở đâu.", en: "Without choosing a database, the server does not know where nhacsi is." } } }
      ],
      giang: [["This is how mysql.exe feels: type, semicolon, Enter.", "mysql.exe dùng đúng như vậy: gõ, chấm phẩy, Enter."]],
      lenh: [["Delete the USE line and run it again.", "Xoá dòng USE rồi chạy lại."]]
    },
    /* 13 */ { phut: 7,
      hd: { vi: "Tiết 2 · 2b) Phần mềm HeidiSQL", en: "Period 2 · 2b) HeidiSQL" },
      tieu: { vi: "HeidiSQL và cách kết nối tới MySQL", en: "HeidiSQL and connecting to MySQL" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Phần mềm khách có **giao diện đồ hoạ**, nguồn mở, miễn phí, chạy trên Windows; có giao diện tiếng Việt.", en: "A **graphical** client; free, open-source, for Windows; has a Vietnamese interface." },
            { vi: "Kết nối MySQL, MariaDB, SQL Server, PostgreSQL… tại chỗ hoặc từ xa, khi có tài khoản hợp lệ.", en: "Connects to MySQL, MariaDB, SQL Server, PostgreSQL… locally or remotely, with a valid account." },
            { vi: "Tạo CSDL, bảng, nhập dữ liệu bằng chuột; vẫn gõ được SQL.", en: "Create databases and tables and enter data with the mouse; you can still type SQL." },
            { vi: "Hai bản: **Installer** (cài đặt) và **Portable** (giải nén là chạy). Đổi tiếng Việt: Tools → Preferences → General → Vietnamese.", en: "Two versions: **Installer** and **Portable** (unzip and run). Vietnamese: Tools → Preferences → General → Vietnamese." }
          ] }],
          [{ hinh: "tin11-bai17/tin11-h17-2.svg", alt: "Hộp thoại quản lí phiên kết nối của HeidiSQL", chu: { vi: "Minh hoạ: hộp thoại quản lí phiên (sơ đồ giản lược)", en: "Illustration: the session manager (simplified)" } }]
        ] },
        { so: [
          { vi: "Nháy **Mới** (New) tạo phiên.", en: "Click **New** to create a session." },
          { vi: "Kiểu mạng MySQL (TCP/IP); máy chủ **127.0.0.1**; cổng **3306**.", en: "Network type MySQL (TCP/IP); host **127.0.0.1**; port **3306**." },
          { vi: "Người dùng **root**, mật khẩu đã đặt khi cài; nháy **Mở** (Open).", en: "User **root** and the password set during installation; click **Open**." }
        ] }
      ],
      giang: [["First click New. Then type the host. Finally enter the password and click Open.", "Trước hết nháy Mới. Sau đó gõ máy chủ. Cuối cùng nhập mật khẩu và nháy Mở."]],
      hoiGV: [["What does 127.0.0.1 mean?", "127.0.0.1 nghĩa là gì?", "Chính máy đang dùng (localhost)."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Cửa sổ làm việc HeidiSQL", en: "Period 2 · The HeidiSQL window" },
      tieu: { vi: "Ba vùng của cửa sổ làm việc", en: "The three areas of the main window" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai17/tin11-h17-3.svg", alt: "Cửa sổ làm việc của HeidiSQL với ba vùng", chu: { vi: "Minh hoạ: cửa sổ làm việc của HeidiSQL (sơ đồ giản lược)", en: "Illustration: the HeidiSQL main window (simplified)" } }],
          [{ bang: {
            dau: [{ vi: "Vùng", en: "Area" }, { vi: "Chức năng", en: "What it does" }],
            hang: [
              [{ vi: "(1) bên trái", en: "(1) left" }, { vi: "Danh sách CSDL; mở một CSDL để thấy các bảng", en: "The list of databases; open one to see its tables" }],
              [{ vi: "(2) phải, trên", en: "(2) top right" }, { vi: "Các thẻ Máy chủ, Cơ sở dữ liệu, Bảng, Dữ liệu, Truy vấn", en: "Tabs: Host, Database, Table, Data, Query" }],
              [{ vi: "(3) dưới", en: "(3) bottom" }, { vi: "Nhật kí: các câu SQL HeidiSQL đã gửi tới máy chủ", en: "The log: SQL that HeidiSQL sent to the server" }]
            ] } }]
        ] },
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "MySQL", en: "MySQL" }, { vi: "mysql.exe", en: "mysql.exe" }, { vi: "HeidiSQL", en: "HeidiSQL" }],
          hang: [
            [{ vi: "Là gì", en: "What" }, { vi: "Hệ QTCSDL (phần mềm chủ)", en: "DBMS (server)" }, { vi: "Phần mềm khách dòng lệnh", en: "Command-line client" }, { vi: "Phần mềm khách đồ hoạ", en: "Graphical client" }],
            [{ vi: "Cách dùng", en: "How" }, { vi: "Chạy thường trực, lưu và xử lí dữ liệu", en: "Runs all the time, stores and processes data" }, { vi: "Gõ câu lệnh SQL", en: "Type SQL" }, { vi: "Chuột, bảng chọn; vẫn gõ được SQL", en: "Mouse and menus; can type SQL" }]
          ] } }
      ],
      giang: [["Watch area 3: HeidiSQL writes the SQL for you. It is a free SQL lesson.", "Để ý vùng 3: HeidiSQL viết SQL thay em. Đó là bài học SQL miễn phí."]],
      hoiGV: [["Why can't HeidiSQL connect if MySQL is not installed?", "Vì sao không cài MySQL thì HeidiSQL không kết nối được?", "HeidiSQL chỉ là phần mềm khách, không tự lưu CSDL; cần máy chủ đang chạy."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập · Hands-on", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành cài đặt và kết nối", en: "Install and connect" },
      khoi: [
        { so: [
          { vi: "Cài MySQL: bộ cài MySQL Community cho Windows; chọn MySQL Server; đặt mật khẩu root; để mặc định cổng 3306, chạy như dịch vụ.", en: "Install MySQL: the MySQL Community installer for Windows; choose MySQL Server; set the root password; keep port 3306 and run it as a service." },
          { vi: "Cài HeidiSQL: bản Installer hoặc Portable từ trang chính thức.", en: "Install HeidiSQL: the Installer or Portable version from the official site." },
          { vi: "Kiểm tra: tạo phiên MySQL (TCP/IP), 127.0.0.1, root, mật khẩu, nháy Mở. Thấy information_schema, mysql, performance_schema, sys ở vùng trái là thành công.", en: "Check: create a MySQL (TCP/IP) session, 127.0.0.1, root, password, Open. If you see information_schema, mysql, performance_schema and sys on the left, it worked." }
        ] },
        { bang: {
          dau: [{ vi: "Lỗi hay gặp", en: "Common problem" }, { vi: "Cách xử lí", en: "Fix" }],
          hang: [
            [{ vi: "Quên mật khẩu root", en: "Forgot the root password" }, { vi: "Ghi mật khẩu ở nơi an toàn ngay khi cài", en: "Write it down somewhere safe when installing" }],
            [{ vi: "Nháy Mở báo không kết nối được", en: "Open says it cannot connect" }, { vi: "Kiểm tra máy chủ MySQL đã cài và đang chạy", en: "Check that the MySQL server is installed and running" }],
            [{ vi: "mysql hiện dấu nhắc -> và chờ", en: "mysql shows -> and waits" }, { vi: "Quên dấu ; – gõ ; rồi Enter", en: "Missing ; – type ; and press Enter" }]
          ] } },
        { p: { vi: "Ở phòng máy trường, MySQL và HeidiSQL thường đã cài sẵn; hỏi thầy cô tên người dùng và mật khẩu.", en: "In the school lab, MySQL and HeidiSQL are usually installed; ask your teacher for the user name and password." } }
      ],
      giang: [["Work in pairs. One reads the steps in English, the other clicks.", "Làm theo cặp. Một bạn đọc các bước bằng tiếng Anh, bạn kia thao tác."]],
      lenh: [["Raise your hand when you see information_schema.", "Giơ tay khi thấy information_schema."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Nhờ AI đọc thông báo lỗi", en: "Asking AI about an error message" },
      khoi: [
        { ds: [
          { vi: "Gặp lỗi như “Can't connect to MySQL server on '127.0.0.1' (10061)”, em có thể hỏi trợ lí AI lỗi đó nghĩa là gì và nên kiểm tra gì.", en: "With an error such as “Can't connect to MySQL server on '127.0.0.1' (10061)”, you can ask an AI assistant what it means and what to check." },
          { vi: "Chỉ chép **thông báo lỗi**; không chép mật khẩu, không chép dữ liệu thật.", en: "Copy only the **error message**; never your password or real data." },
          { vi: "Làm theo từng bước, kiểm tra lại; nếu AI bảo tắt tường lửa, gỡ phần mềm… hãy hỏi thầy cô trước.", en: "Follow one step at a time and check; if AI says to turn off the firewall or uninstall software, ask your teacher first." }
        ] },
        { hoi: { cau: { vi: "Em định dán gì vào khung chat AI?", en: "What should you paste into the AI chat?" }, chon: [{ vi: "Thông báo lỗi kết nối", en: "The connection error message" }, { vi: "Mật khẩu root để AI thử giúp", en: "The root password so AI can try" }, { vi: "Toàn bộ bảng điểm của lớp", en: "The whole class marks table" }], dung: 0, giai: { vi: "Mật khẩu và dữ liệu thật phải giữ kín.", en: "Passwords and real data must stay private." } } }
      ],
      giang: [["AI is a good helper for error messages, but your password is yours alone.", "AI giúp tốt khi đọc lỗi, nhưng mật khẩu là của riêng em."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Nêu ba lợi ích của quản trị CSDL trên máy tính.", en: "Give three benefits of managing a database on a computer." }, dap: { vi: "Nhanh chóng, kịp thời; chính xác; tiện lợi, dùng chung; an toàn, bảo mật.", en: "Fast; accurate; convenient and shared; safe and secure." } },
          { cau: { vi: "Phần mềm nào là phần mềm khách đồ hoạ?", en: "Which one is a graphical client?" }, chon: [{ vi: "mysqld", en: "mysqld" }, { vi: "HeidiSQL", en: "HeidiSQL" }, { vi: "mysql.exe", en: "mysql.exe" }], dung: 1, dap: { vi: "HeidiSQL.", en: "HeidiSQL." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Câu lệnh xem danh sách CSDL trong mysql.exe?", en: "The command to list databases in mysql.exe?" }, dap: { vi: "SHOW DATABASES;", en: "SHOW DATABASES;" } },
          { cau: { vi: "Kết nối HeidiSQL tại chỗ cần máy chủ và cổng nào?", en: "Which host and port for a local HeidiSQL connection?" }, dap: { vi: "127.0.0.1 (localhost), cổng 3306.", en: "127.0.0.1 (localhost), port 3306." } },
          { cau: { vi: "Nêu hai đặc điểm của MySQL.", en: "Give two features of MySQL." }, dap: { vi: "Nguồn mở, miễn phí; gọn nhẹ, nhanh; chạy nhiều hệ điều hành; dùng cho bài toán nhỏ và lớn.", en: "Free and open-source; light and fast; runs on many operating systems; for small and large problems." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "MYSQL", hang: [
          { dap: "MANUAL", vt: 0, goiY: { vi: "Thủ công, làm bằng tay (tiếng Anh).", en: "Done by hand, not by computer." } },
          { dap: "KEY", vt: 2, goiY: { vi: "Khoá chính: primary …", en: "Primary …" } },
          { dap: "SERVER", vt: 0, goiY: { vi: "Phần mềm chủ, lưu CSDL.", en: "The software that stores the databases." } },
          { dap: "SQL", vt: 1, goiY: { vi: "Ngôn ngữ truy vấn mà MySQL dùng.", en: "The query language MySQL uses." } },
          { dap: "LOCALHOST", vt: 0, goiY: { vi: "Tên gọi khác của 127.0.0.1.", en: "Another name for 127.0.0.1." } }
        ], loiKet: { vi: "MYSQL – hệ QTCSDL ta dùng suốt Chủ đề 6.", en: "MYSQL – the DBMS we use for all of Topic 6." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Quản trị CSDL trên máy tính: nhanh chóng, kịp thời, chính xác, tiện lợi, dùng chung, an toàn.", en: "Managing a database on a computer is fast, timely, accurate, convenient, shared and safe." },
          { vi: "MySQL: hệ QTCSDL quan hệ nguồn mở, miễn phí, gọn nhẹ, nhanh, chạy nhiều hệ điều hành; làm việc theo mô hình khách – chủ.", en: "MySQL: a free, open-source, light and fast relational DBMS for many operating systems; it works client–server." },
          { vi: "HeidiSQL: phần mềm khách đồ hoạ nguồn mở, miễn phí, dùng thay mysql.exe; kết nối 127.0.0.1, cổng 3306, root.", en: "HeidiSQL: a free, open-source graphical client used instead of mysql.exe; connect to 127.0.0.1, port 3306, root." }
        ] },
        { so: [
          { vi: "Vận dụng SGK: tìm hiểu thêm về MySQL và HeidiSQL (ví dụ từ khoá “MySQL là gì”, “HeidiSQL hướng dẫn”).", en: "Textbook application: learn more about MySQL and HeidiSQL (for example search “what is MySQL”, “HeidiSQL tutorial”)." },
          { vi: "Hoàn thành Worksheet 17.", en: "Finish Worksheet 17." },
          { vi: "Chuẩn bị Bài 18. Thực hành xác định cấu trúc bảng và các trường khoá.", en: "Prepare for Lesson 18. Practice: deciding table structures and key fields." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 18. Thực hành xác định cấu trúc bảng và các trường khoá.", en: "See you in Lesson 18. Practice: deciding table structures and key fields." } }],
      giang: [["Thank you, everyone. Remember your root password! See you next lesson.", "Cảm ơn cả lớp. Nhớ mật khẩu root nhé! Hẹn gặp lại bài sau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Which is faster for finding one student's marks, paper or computer?", "Tìm điểm một HS, giấy hay máy tính nhanh hơn?", "Computer (máy tính)."]]}, "7": {"t": [["paper record", "/ˈpeɪpə ˈrekɔːd/", "hồ sơ giấy"]]}, "8": {"m": "Cho HS đoán thời gian lật sổ tìm một trong 50 000 HS rồi so với thời gian truy vấn."}, "9": {"g": [["In the client–server model, the server stores the database and clients send requests.", "Trong mô hình khách – chủ, máy chủ lưu CSDL, máy khách gửi yêu cầu."]], "t": [["client", "/ˈklaɪənt/", "máy khách"], ["server", "/ˈsɜːvə/", "máy chủ"]]}, "10": {"g": [["MySQL Community is free; mysql.exe is its command-line client.", "MySQL Community miễn phí; mysql.exe là trình khách dòng lệnh."]], "t": [["install", "/ɪnˈstɔːl/", "cài đặt"]], "m": "Nếu phòng máy không cho cài, GV cài sẵn trên một máy và trình chiếu."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"l": [["Type SHOW DATABASES; and press Enter.", "Gõ SHOW DATABASES; và nhấn Enter."]]}, "13": {"g": [["HeidiSQL is a free graphical client for MySQL.", "HeidiSQL là trình khách đồ hoạ miễn phí cho MySQL."]], "t": [["graphical", "/ˈɡræfɪkl/", "đồ hoạ"], ["connect", "/kəˈnekt/", "kết nối"]]}, "14": {"l": [["Point to the three areas of the window and name them.", "Chỉ vào ba vùng của cửa sổ và gọi tên."]]}, "15": {"m": "Nhắc HS ghi lại mật khẩu root ở nơi an toàn; không dùng mật khẩu thật của mình."}, "16": {"g": [["Copy the exact error message when you ask AI for help.", "Chép đúng thông báo lỗi khi hỏi AI giúp đỡ."]], "t": [["error message", "/ˈerə ˈmesɪdʒ/", "thông báo lỗi"]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What does the server do in the client–server model?", "Máy chủ làm gì trong mô hình khách – chủ?", "It stores the database and answers clients' requests."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
