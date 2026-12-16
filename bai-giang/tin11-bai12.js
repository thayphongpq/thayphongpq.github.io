/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 12. Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu · 2 tiết (90 phút)
   Nguồn: SGK Tin học 11 KNTT, trang 58–63 (qua trang tóm tắt tin-hoc/tin11-bai12.html). Chưa đối chiếu với tệp PowerPoint Bài 12 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: số tiết (soạn 2 tiết, theo ghi chú PPCT ngày 15/12 bài này 2 tiết); slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI và hệ QTCSDL) là mở rộng.
   Tên hệ QTCSDL (MySQL, SQL Server) ở slide 14 chỉ là ví dụ của trang tóm tắt; hai chương trình Python là mô phỏng tự soạn, không phải hệ QTCSDL thật.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai12/. */
window.BAI_GIANG = {
  ma: "tin11-bai12",
  tieuDe: { vi: "Bài 12. Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu", en: "Lesson 12. Database management systems and database systems" },
  tomTat: "../tin-hoc/tin11-bai12.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Phòng máy, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "A computer lab, TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 12 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 12 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn lại Bài 11: khái niệm và các thuộc tính của CSDL.", en: "Review Lesson 11: what a database is and its properties." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 12 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên bốn nhóm chức năng. Lớp khá: Mức 3 – nhóm trình bày bằng tiếng Anh một hệ CSDL thực tế và ba thành phần của nó. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 12 in English. New classes: Level 1 – only the word list and the names of the four function groups. Stronger classes: Level 3 – groups present a real database system and its three parts in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 12; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "DBMS", am: "/ˌdiː biː em ˈes/", nghia: "hệ quản trị cơ sở dữ liệu (hệ QTCSDL)", cau: "MySQL is a DBMS." },
        { tu: "define", am: "/dɪˈfaɪn/", nghia: "định nghĩa, khai báo", cau: "First we define the tables and their fields." },
        { tu: "constraint", am: "/kənˈstreɪnt/", nghia: "ràng buộc (dữ liệu)", cau: "A constraint says book codes must be unique." },
        { tu: "retrieve", am: "/rɪˈtriːv/", nghia: "truy xuất (dữ liệu)", cau: "The DBMS retrieves all books with “11” in the title." },
        { tu: "transaction", am: "/trænˈzækʃn/", nghia: "giao dịch", cau: "Borrowing a book is one transaction: both steps happen or neither does." },
        { tu: "application", am: "/ˌæplɪˈkeɪʃn/", nghia: "phần mềm ứng dụng", cau: "The school app shows marks to parents." },
        { tu: "centralised", am: "/ˈsentrəlaɪzd/", nghia: "tập trung", cau: "A centralised database is stored in one place." },
        { tu: "distributed", am: "/dɪˈstrɪbjuːtɪd/", nghia: "phân tán", cau: "A bank uses a distributed database across many branches." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Định nghĩa", en: "Defining" }, mau: ["A DBMS is software that lets us create, update and retrieve a database.", "A database system consists of a database, a DBMS and applications."] },
          { chucNang: { vi: "Phân loại", en: "Classifying" }, mau: ["Setting a constraint belongs to the data definition group.", "Searching for a book is an example of retrieving data."] },
          { chucNang: { vi: "So sánh", en: "Comparing" }, mau: ["A centralised database is simpler, but a distributed one is easier to expand.", "Unlike a DBMS, a database system includes applications."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc kết quả chương trình mô phỏng ràng buộc dữ liệu và giao dịch mượn sách, khi xếp chức năng vào nhóm và khi so sánh hệ CSDL tập trung với phân tán.", en: "Ss use English when they read the output of programs on constraints and book-borrowing transactions, when they sort functions into groups and when they compare centralised and distributed systems." }
      },
      c4: {
        content: { vi: "Khái niệm hệ QTCSDL và bốn nhóm chức năng; khái niệm hệ CSDL và ba thành phần; hệ CSDL tập trung và phân tán.", en: "What a DBMS is and its four function groups; what a database system is and its three parts; centralised and distributed systems." },
        communication: { vi: "Dùng mẫu câu ở mục b để định nghĩa, phân loại chức năng, so sánh hai loại hệ CSDL.", en: "Use the frames in b) to define, classify functions and compare the two kinds of system." },
        cognition: { vi: "Xếp chức năng vào nhóm; phân biệt hệ QTCSDL với hệ CSDL; phân tích ưu, nhược điểm của hệ CSDL tập trung và phân tán.", en: "Sort functions into groups; tell a DBMS from a database system; analyse strengths and weaknesses of centralised and distributed systems." },
        culture: { vi: "Tôn trọng quyền truy cập của từng người dùng; hiểu dữ liệu điểm thi, ngân hàng cần được bảo vệ.", en: "Respect each user's access rights; understand that exam and bank data must be protected." }
      },
      phieu: {
        tomTat: [
          "A database management system (DBMS) is software for creating, storing, updating and retrieving a database, keeping it secure and safe, and letting applications use it.",
          "A DBMS has four function groups: data definition; updating and retrieving data; security and safety; and an application programming interface.",
          "A database system has three parts: the database, the DBMS that manages it, and the database applications.",
          "A centralised system stores all data in one place; a distributed system stores data on many connected computers in different places."
        ],
        viDu: {
          de: "Which function group does each job belong to: (1) the end date of a library card must be after the start date; (2) find the Informatics 11 book; (3) a reader may only search for books?",
          buoc: [
            "Step 1 – A rule that data must follow is a constraint, so (1) is data definition.",
            "Step 2 – Searching is retrieving, so (2) is updating and retrieving data.",
            "Step 3 – Deciding who can do what is access control, so (3) is security and safety."
          ]
        },
        cau: [
          { loai: "chon", de: "Which of these is a DBMS?", chon: ["Microsoft Word", "MySQL", "Google Chrome", "Python"], dung: 1, dap: "B. MySQL." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["constraint", "ràng buộc"], ["transaction", "giao dịch"], ["centralised", "tập trung"], ["distributed", "phân tán"]], dap: "1 – ràng buộc; 2 – giao dịch; 3 – tập trung; 4 – phân tán." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "A DBMS and a database system are the same thing.", dung: false }, { en: "Making regular backups is a security and safety function.", dung: true }, { en: "In a centralised system, users must sit at the server.", dung: false }, { en: "A distributed system keeps working when one site fails.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "A library has 1 copy of a book. Two readers try to borrow it at the same time. How many loans can the DBMS accept, and how many copies are left?", dap: "One loan; 0 copies left (the other reader is told there are no copies)." },
          { loai: "giaiThich", de: "Explain in English why a bank with many branches uses a distributed database.", dap: "Data is kept near each branch, so access is fast; if one site fails the others keep working; and new branches can be added easily." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 12."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được khái niệm hệ QTCSDL và bốn nhóm chức năng.", en: "States what a DBMS is and its four function groups." },
          { vi: "Nêu được ba thành phần của hệ CSDL.", en: "Names the three parts of a database system." },
          { vi: "Phân biệt được hệ CSDL tập trung và phân tán.", en: "Tells centralised and distributed systems apart." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng DBMS, constraint, retrieve, transaction.", en: "Uses DBMS, constraint, retrieve and transaction correctly." },
          { vi: "So sánh với but / unlike.", en: "Compares with but / unlike." }
        ],
        exit: [
          { vi: "Viết ba thành phần của một hệ CSDL bằng tiếng Anh.", en: "Write the three parts of a database system in English." },
          { vi: "Cho một ví dụ về hệ CSDL phân tán.", en: "Give one example of a distributed database system." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: ai đọc, ghi các tệp CSDL thay người dùng?", en: "Warm-up: who reads and writes database files for the users?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nhận ra cần một phần mềm chuyên dụng đứng giữa người dùng và tệp dữ liệu.", en: "Know the objectives; meet the key words; see that users need special software between them and the data files." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ý kiến của nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Users don't know the file structure. How can they still use the data?", "Người dùng không biết cấu trúc tệp. Làm sao họ vẫn dùng được dữ liệu?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["Discuss in pairs.", "Thảo luận theo cặp."]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["What do we need?", "Ta cần gì?"]] },
          ketLuan: { vi: "GV dẫn vào bài: phần mềm đó là hệ quản trị CSDL.", en: "T leads in: that software is a database management system.", noi: [["Today we meet the DBMS.", "Hôm nay ta làm quen với hệ QTCSDL."]] }
        } },
      { ten: { vi: "Khái niệm và các nhóm chức năng của hệ QTCSDL", en: "What a DBMS is and its function groups" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Hiểu khái niệm hệ QTCSDL; nêu và cho ví dụ bốn nhóm chức năng.", en: "Understand what a DBMS is; name and give examples of the four function groups." },
        noiDung: { vi: "Hoạt động 1; khái niệm; chức năng định nghĩa, cập nhật và truy xuất; chương trình mô phỏng ràng buộc; chức năng bảo mật, an toàn và giao diện lập trình; Đúng/Sai.", en: "Activity 1; the definition; data definition, updating and retrieving; a constraint simulation; security, safety and the programming interface; true/false." },
        sanPham: { vi: "Câu trả lời Hoạt động 1; kết quả chương trình; bảng bốn nhóm chức năng.", en: "Activity 1 answers; the program output; the table of four function groups." },
        toChuc: {
          chuyenGiao: { vi: "GV giao Hoạt động 1 (slide 7), giảng hai nhóm chức năng đầu (slide 8), giao chạy chương trình (slide 9), giảng hai nhóm còn lại (slide 10).", en: "T sets Activity 1 (slide 7), explains the first two groups (slide 8), sets the program (slide 9) and explains the other two groups (slide 10).", noi: [["Which abilities should database software have?", "Phần mềm làm việc với CSDL cần những khả năng nào?"]] },
          thucHien: { vi: "HS thảo luận, chạy chương trình với mã sách trùng và không trùng.", en: "Ss discuss and run the program with a used and a new book code.", noi: [["Type S01 first, then S04.", "Gõ S01 trước, rồi S04."]] },
          baoCao: { vi: "Vài HS đọc kết quả bằng tiếng Anh; cả lớp chơi Đúng/Sai (slide 11).", en: "Some Ss read the output in English; the class plays true/false (slide 11).", noi: [["Why was the book rejected?", "Vì sao cuốn sách bị từ chối?"]] },
          ketLuan: { vi: "GV chốt khái niệm hệ QTCSDL và bảng bốn nhóm chức năng.", en: "T concludes with the DBMS definition and the table of four groups.", noi: [["Define, update and retrieve, protect, connect.", "Định nghĩa, cập nhật và truy xuất, bảo vệ, kết nối."]] }
        } },
      { ten: { vi: "Giao dịch, hệ CSDL, hệ CSDL tập trung và phân tán", en: "Transactions, database systems, centralised and distributed systems" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Hiểu kiểm soát giao dịch; nêu ba thành phần của hệ CSDL; phân biệt hệ CSDL tập trung và phân tán.", en: "Understand transaction control; name the three parts of a database system; tell centralised and distributed systems apart." },
        noiDung: { vi: "Chương trình mượn cuốn sách cuối cùng; Hoạt động 2; Hình 12.1; bảng ví dụ hệ CSDL; Hình 12.2 và bảng so sánh; AI.", en: "The last-copy borrowing program; Activity 2; Figure 12.1; examples of database systems; Figure 12.2 and the comparison table; AI." },
        sanPham: { vi: "Sơ đồ ba thành phần; bảng so sánh của nhóm.", en: "A diagram of the three parts; group comparison tables." },
        toChuc: {
          chuyenGiao: { vi: "GV giao chạy chương trình giao dịch (slide 12), Hoạt động 2 và khái niệm hệ CSDL (slide 13), ví dụ (slide 14), so sánh hai loại hệ CSDL (slide 15), bàn về AI (slide 16).", en: "T sets the transaction program (slide 12), Activity 2 and the definition (slide 13), examples (slide 14), the comparison (slide 15) and the AI discussion (slide 16).", noi: [["What else do we need besides the exam mark database?", "Ngoài CSDL điểm thi còn cần những gì?"]] },
          thucHien: { vi: "HS chạy chương trình; nhóm vẽ sơ đồ hệ tra cứu điểm thi và lập bảng so sánh.", en: "Ss run the program; groups draw the exam lookup system and build a comparison table.", noi: [["Draw the three parts and label them in English.", "Vẽ ba thành phần và ghi tên bằng tiếng Anh."]] },
          baoCao: { vi: "Nhóm trình bày sơ đồ và bảng so sánh.", en: "Groups present their diagrams and tables.", noi: [["A centralised system is…, but a distributed one is…", "Hệ tập trung thì…, còn hệ phân tán thì…"]] },
          ketLuan: { vi: "GV chốt: hệ CSDL = CSDL + hệ QTCSDL + phần mềm ứng dụng; tập trung và phân tán khác nhau ở nơi lưu dữ liệu.", en: "T concludes: database system = database + DBMS + applications; centralised and distributed differ in where data is stored.", noi: [["A DBMS is only one part of a database system.", "Hệ QTCSDL chỉ là một thành phần của hệ CSDL."]] }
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
        noiDung: { vi: "Ghi nhớ; luyện tập, vận dụng SGK; chuẩn bị Bài 13.", en: "Key points; textbook practice and application; preparing for Lesson 13." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 13 (slide 20).", en: "T comments and asks Ss to prepare Lesson 13 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu", en: "Topic 4. Introduction to database systems" },
      tieu: { vi: "Bài 12. Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu", en: "Lesson 12. Database management systems and database systems" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we meet the software that looks after databases.", "Chào cả lớp. Hôm nay ta làm quen với phần mềm trông coi các CSDL."],
        ["Lesson 12: Database management systems and database systems.", "Bài 12: Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu."]
      ],
      lenh: [["Open your textbooks to page 58, please.", "Các em mở sách trang 58."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Hiểu khái niệm hệ quản trị cơ sở dữ liệu (hệ QTCSDL) và các nhóm chức năng của nó.", en: "Understand what a database management system (DBMS) is and its function groups." },
          { vi: "Hiểu khái niệm hệ cơ sở dữ liệu (hệ CSDL) và các thành phần của nó.", en: "Understand what a database system is and its parts." },
          { vi: "Phân biệt hệ CSDL tập trung và hệ CSDL phân tán.", en: "Tell centralised and distributed database systems apart." }
        ] }
      ],
      giang: [["When you look up your exam results online, a whole database system works for you.", "Khi em tra cứu điểm thi trên mạng, cả một hệ CSDL đang làm việc cho em."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Nhận ra hệ CSDL trong ứng dụng hằng ngày; thử ràng buộc dữ liệu và giao dịch bằng chương trình; hiểu vì sao cần phân quyền và sao lưu.", en: "Spot database systems in everyday apps; try constraints and transactions with programs; understand why access rights and backups matter." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết trợ lí AI có thể chuyển câu hỏi thành yêu cầu gửi hệ QTCSDL, nhưng vẫn phải theo quyền truy cập và cần được kiểm tra.", en: "Know that AI assistants can turn questions into requests for a DBMS, but they must follow access rights and be checked." }]
          ] } }
      ],
      giang: [["Every app on your phone talks to a DBMS somewhere.", "Mọi ứng dụng trên điện thoại đều trò chuyện với một hệ QTCSDL ở đâu đó."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["DBMS", "/ˌdiː biː em ˈes/", "hệ quản trị CSDL"],
            ["define", "/dɪˈfaɪn/", "định nghĩa, khai báo"],
            ["constraint", "/kənˈstreɪnt/", "ràng buộc"],
            ["retrieve", "/rɪˈtriːv/", "truy xuất"],
            ["transaction", "/trænˈzækʃn/", "giao dịch"],
            ["application", "/ˌæplɪˈkeɪʃn/", "phần mềm ứng dụng"],
            ["centralised", "/ˈsentrəlaɪzd/", "tập trung"],
            ["distributed", "/dɪˈstrɪbjuːtɪd/", "phân tán"]
          ] } }
      ],
      tu: [["constraint", "/kənˈstreɪnt/", "ràng buộc"], ["distributed", "/dɪˈstrɪbjuːtɪd/", "phân tán"]],
      giang: [["DBMS stands for database management system. Distributed: dis-TRI-bu-ted.", "DBMS là viết tắt của database management system. Distributed nhấn âm TRI."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Ai đọc, ghi tệp CSDL thay người dùng?", en: "Who reads and writes database files for the users?" },
      khoi: [
        { p: { vi: "Một CSDL lưu dữ liệu dưới dạng các tệp có cấu trúc được thiết kế riêng để nhiều người cùng khai thác. Nhưng người dùng thường không biết cấu trúc các tệp đó và không thể tự viết chương trình đọc, ghi dữ liệu. Cần giải quyết thế nào?", en: "A database keeps data in specially designed files so that many people can use it. But users usually don't know how those files are built and can't write programs to read or write them. How can we solve this?" } },
        { ds: [
          { vi: "Cần một **phần mềm chuyên dụng** đứng giữa người dùng và các tệp: nó biết cách lưu, đọc, ghi; người dùng chỉ cần nêu yêu cầu.", en: "We need **special software** between users and the files: it knows how to store, read and write; users only say what they want." },
          { vi: "Thêm các **phần mềm ứng dụng** có giao diện dễ dùng để khai thác dữ liệu thuận tiện.", en: "We also build **applications** with easy screens so people can use the data comfortably." }
        ] }
      ],
      giang: [["You don't need to know how an engine works to drive a car. The DBMS is the engine.", "Lái xe không cần biết động cơ chạy thế nào. Hệ QTCSDL chính là động cơ."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["DBMS", "hệ quản trị CSDL"],
          ["constraint", "ràng buộc"],
          ["retrieve", "truy xuất"],
          ["transaction", "giao dịch"],
          ["centralised", "tập trung"],
          ["distributed", "phân tán"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Hoạt động 1", en: "Period 1 · 1. Activity 1" },
      tieu: { vi: "Phần mềm làm việc với CSDL cần những khả năng nào?", en: "What should database software be able to do?" },
      khoi: [
        { p: { vi: "Soạn văn bản cần phần mềm soạn thảo; lập bảng số liệu cần phần mềm bảng tính. Phần mềm làm việc với CSDL cần khả năng nào?", en: "Writing text needs a word processor; making number tables needs a spreadsheet. What should database software be able to do?" } },
        { so: [
          { vi: "Cung cấp công cụ tạo lập CSDL.", en: "Provide tools to create a database." },
          { vi: "Cập nhật dữ liệu và tự động kiểm tra tính đúng đắn của dữ liệu.", en: "Update data and check automatically that it is correct." },
          { vi: "Hỗ trợ truy xuất dữ liệu.", en: "Help retrieve data." },
          { vi: "Cung cấp giao diện để mọi người dễ dàng xem nội dung các bảng.", en: "Give everyone an easy screen to view the tables." }
        ] },
        { ghiNho: [
          { vi: "**Hệ QTCSDL** (Database Management System – DBMS) là phần mềm cung cấp phương thức tạo lập, lưu trữ, cập nhật và truy xuất CSDL, đảm bảo bảo mật, an toàn cho CSDL và cung cấp công cụ để phần mềm ứng dụng khai thác CSDL.", en: "A **DBMS** (database management system) is software for creating, storing, updating and retrieving a database, keeping it secure and safe, and giving applications tools to use it." }
        ] }
      ],
      giang: [["All four! And it must also protect and back up the data.", "Cần cả bốn! Và còn phải bảo vệ, sao lưu dữ liệu."]],
      hoiGV: [["Which ability is missing from the list?", "Còn khả năng nào chưa có trong danh sách?", "Bảo vệ dữ liệu (ai được xem, ai được sửa) và sao lưu."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1a–b. Các nhóm chức năng", en: "Period 1 · 1a–b. Function groups" },
      tieu: { vi: "Định nghĩa dữ liệu; cập nhật và truy xuất dữ liệu", en: "Data definition; updating and retrieving data" },
      khoi: [
        { p: { vi: "Ví dụ: CSDL thư viện gồm ba bảng Danh mục sách, Bạn đọc, Thẻ thư viện.", en: "Example: a library database with three tables: Books, Readers and Library cards." } },
        { cot: [
          [{ ds: [
            { vi: "**a) Định nghĩa dữ liệu**", en: "**a) Data definition**" },
            { vi: "Khai báo CSDL: tên CSDL, các bảng, các trường và kiểu dữ liệu.", en: "Declare the database: its name, tables, fields and data types." },
            { vi: "Tạo lập, sửa kiến trúc: thêm bảng, thêm hoặc bớt trường…", en: "Create or change the structure: add tables, add or remove fields…" },
            { vi: "Thiết lập **ràng buộc**: Ngày kết thúc phải lớn hơn Ngày bắt đầu; Mã sách không trùng.", en: "Set **constraints**: the end date must be after the start date; book codes must be unique." }
          ] }],
          [{ ds: [
            { vi: "**b) Cập nhật và truy xuất**", en: "**b) Updating and retrieving**" },
            { vi: "Cập nhật: thêm, sửa, xoá; hệ QTCSDL tự kiểm tra ràng buộc, dữ liệu vi phạm bị từ chối.", en: "Update: add, edit, delete; the DBMS checks the constraints and rejects bad data." },
            { vi: "Truy xuất: tìm kiếm, sắp xếp, lọc, tổng hợp. Ví dụ: tìm sách “Tin học 11”, liệt kê thẻ đã hết hạn.", en: "Retrieve: search, sort, filter, summarise. Example: find the Informatics 11 book, list expired cards." }
          ] }]
        ] }
      ],
      giang: [["First we define the shape of the data, then we fill it and ask questions.", "Trước hết khai báo hình dạng dữ liệu, rồi nhập dữ liệu và đặt câu hỏi."]],
      hoiGV: [["Is “book codes must be unique” a definition or an update?", "“Mã sách không trùng” là định nghĩa hay cập nhật?", "Định nghĩa dữ liệu (thiết lập ràng buộc); khi cập nhật, hệ QTCSDL kiểm tra ràng buộc đó."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: hệ QTCSDL tí hon kiểm tra ràng buộc (Python)", en: "Hands-on: a tiny DBMS that checks constraints (Python)" },
      khoi: [
        { so: [
          { vi: "Chương trình mô phỏng hai ràng buộc: **mã sách không trùng** và **ngày kết thúc thẻ sau ngày bắt đầu**.", en: "The program simulates two constraints: **unique book codes** and **a card's end date after its start date**." },
          { vi: "Gõ S01 (đã có) rồi chạy lại với S04. Quan sát dữ liệu nào bị từ chối và kết quả tìm kiếm.", en: "Type S01 (already used), then run again with S04. See which data is rejected and what the searches return." }
        ] },
        { py: "books = {\"S01\": \"Tin học 11\", \"S02\": \"Vật lí 11\"}\ncards = {}\n\ndef add_book(code, title):                 # update + check a constraint\n    if code in books:\n        print(\"Rejected:\", code, \"is already used (codes must be unique)\")\n    else:\n        books[code] = title\n        print(\"Added:\", code, \"-\", title)\n\ndef add_card(no, start, end):\n    if end <= start:\n        print(\"Rejected card\", no, \"- end date must be after start date\")\n    else:\n        cards[no] = (start, end)\n        print(\"Added card\", no)\n\ndef find(word):                            # retrieve\n    return [c for c, t in books.items() if word.lower() in t.lower()]\n\nadd_book(\"S03\", \"Hoá học 11\")\nadd_book(input(\"Code of the new book: \"), \"Ngữ văn 11\")\nadd_card(\"T01\", \"2026-09-05\", \"2027-05-31\")\nadd_card(\"T02\", \"2026-09-05\", \"2026-01-01\")\nprint(\"Books with '11':\", find(\"11\"))\nprint(\"Search 'tin':\", find(\"tin\"))", vao: "S01" },
        { hoi: { cau: { vi: "Vì sao thẻ T02 bị từ chối?", en: "Why is card T02 rejected?" }, chon: [{ vi: "Trùng số thẻ", en: "The card number is used" }, { vi: "Ngày kết thúc trước ngày bắt đầu", en: "The end date is before the start date" }, { vi: "Thư viện hết thẻ", en: "The library has no cards left" }], dung: 1, giai: { vi: "Vi phạm ràng buộc đã khai báo; hệ QTCSDL từ chối khi cập nhật.", en: "It breaks a declared constraint, so the DBMS rejects it on update." } } }
      ],
      giang: [["The user never opens a file. They only ask the DBMS.", "Người dùng không mở tệp nào cả, chỉ yêu cầu hệ QTCSDL."]],
      lenh: [["Run it with S01, then with S04.", "Chạy với S01, rồi với S04."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · 1c–d. Các nhóm chức năng", en: "Period 1 · 1c–d. Function groups" },
      tieu: { vi: "Bảo mật, an toàn CSDL; giao diện lập trình ứng dụng", en: "Security and safety; the application programming interface" },
      khoi: [
        { ds: [
          { vi: "**Kiểm soát quyền truy cập**: thủ thư được thêm, sửa, xoá sách; bạn đọc chỉ được tra cứu.", en: "**Access control**: librarians can add, edit and delete books; readers can only search." },
          { vi: "**Kiểm soát giao dịch**: nhiều người cùng cập nhật hoặc mất điện giữa chừng, dữ liệu vẫn đúng và nhất quán.", en: "**Transaction control**: when many people update at once, or the power fails midway, data stays correct and consistent." },
          { vi: "**Sao lưu dự phòng**: tạo bản sao định kì để khôi phục khi hỏng, mất.", en: "**Backups**: make regular copies to restore lost or damaged data." },
          { vi: "**Giao diện lập trình ứng dụng**: phần mềm viết bằng Python, Java, PHP… gửi yêu cầu tới hệ QTCSDL và nhận kết quả, không cần biết tệp lưu thế nào.", en: "**Programming interface**: software written in Python, Java, PHP… sends requests to the DBMS and gets results, without knowing how files are stored." }
        ] },
        { bang: {
          dau: [{ vi: "Nhóm chức năng", en: "Function group" }, { vi: "Gồm", en: "Includes" }],
          hang: [
            [{ vi: "Định nghĩa dữ liệu", en: "Data definition" }, { vi: "Khai báo CSDL; sửa kiến trúc; thiết lập ràng buộc", en: "Declare the database; change its structure; set constraints" }],
            [{ vi: "Cập nhật và truy xuất", en: "Updating and retrieving" }, { vi: "Thêm, sửa, xoá; tìm kiếm, sắp xếp, lọc, tổng hợp", en: "Add, edit, delete; search, sort, filter, summarise" }],
            [{ vi: "Bảo mật, an toàn", en: "Security and safety" }, { vi: "Quyền truy cập; giao dịch; sao lưu", en: "Access rights; transactions; backups" }],
            [{ vi: "Giao diện lập trình ứng dụng", en: "Programming interface" }, { vi: "Công cụ để phần mềm ứng dụng truy vấn CSDL", en: "Tools for applications to query the database" }]
          ] } }
      ],
      giang: [["Four groups: define, update and retrieve, protect, connect.", "Bốn nhóm: định nghĩa, cập nhật và truy xuất, bảo vệ, kết nối."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Thiết lập ràng buộc “Mã sách không trùng” thuộc nhóm định nghĩa dữ liệu.", en: "Setting the rule “book codes must be unique” is data definition.", dung: true },
          { vi: "Tìm sách “Tin học 11” thuộc nhóm bảo mật, an toàn.", en: "Finding the Informatics 11 book is a security function.", dung: false, giai: { vi: "Đó là truy xuất dữ liệu.", en: "It is retrieving data." } },
          { vi: "Sao lưu định kì là chức năng bảo mật, an toàn CSDL.", en: "Regular backups are a security and safety function.", dung: true },
          { vi: "Muốn dùng hệ QTCSDL, người dùng phải biết cấu trúc tệp dữ liệu.", en: "To use a DBMS, users must know the structure of the data files.", dung: false, giai: { vi: "Người dùng chỉ nêu yêu cầu, hệ QTCSDL lo việc đọc, ghi.", en: "Users only make requests; the DBMS does the reading and writing." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { them: true, phut: 6,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: hai bạn cùng mượn cuốn sách cuối cùng (Python)", en: "Hands-on: two readers want the last copy (Python)" },
      khoi: [
        { so: [
          { vi: "Mượn sách là **một giao dịch** gồm hai bước: ghi phiếu mượn và giảm số sách trong kho. Hai bước cùng xong, hoặc cùng không làm.", en: "Borrowing is **one transaction** with two steps: write the loan slip and reduce the stock. Both steps happen, or neither does." },
          { vi: "Gõ tên bạn bấm trước (An hoặc Bình). Cuối chương trình mô phỏng mất điện giữa hai bước.", en: "Type who clicks first (An or Bình). At the end the program simulates a power cut between the two steps." }
        ] },
        { py: "stock = {\"Tin học 11\": 1, \"Vật lí 11\": 2}\nloans = []\n\ndef borrow(reader, title):\n    if stock[title] == 0:\n        print(reader, \"- sorry, no copies left\")\n        return\n    loans.append((reader, title))   # step 1: write the loan slip\n    stock[title] -= 1               # step 2: reduce the stock\n    print(reader, \"borrowed\", title)\n\nfirst = input(\"Who clicks first? \")\nsecond = \"An\" if first != \"An\" else \"Bình\"\nborrow(first, \"Tin học 11\")\nborrow(second, \"Tin học 11\")\nprint(\"Copies left:\", stock[\"Tin học 11\"])\n\n# A power cut after step 1: roll back so data stays consistent\nsaved = list(loans)\nloans.append((\"Chi\", \"Vật lí 11\"))   # step 1 done\nprint(\"Power cut before step 2! Rolling back...\")\nloans[:] = saved\nprint(\"Loans:\", loans)\nprint(\"Stock:\", stock)", vao: "Bình" },
        { hoi: { cau: { vi: "Nếu không quay lui, sau khi mất điện dữ liệu sẽ sai thế nào?", en: "Without the rollback, what would be wrong after the power cut?" }, chon: [{ vi: "Có phiếu mượn nhưng kho không giảm", en: "A loan slip exists but the stock is not reduced" }, { vi: "Mất hết sách", en: "All books are lost" }, { vi: "Không có gì sai", en: "Nothing is wrong" }], dung: 0, giai: { vi: "Phiếu mượn và số sách không khớp: mất nhất quán.", en: "The loan slips and stock don't match: inconsistency." } } }
      ],
      giang: [["Only one reader gets the last copy, and the data never stays half-done.", "Chỉ một bạn mượn được cuốn cuối, và dữ liệu không bao giờ dở dang."]],
      lenh: [["Type Bình, then run again with An.", "Gõ Bình, rồi chạy lại với An."]]
    },
    /* 13 */ { phut: 7,
      hd: { vi: "Tiết 2 · 2. Hệ cơ sở dữ liệu", en: "Period 2 · 2. Database systems" },
      tieu: { vi: "Hoạt động 2: tra cứu điểm thi vào lớp 10", en: "Activity 2: looking up Grade 10 entrance exam results" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai12/tin11-h12-1.svg", alt: "Người dùng làm việc với phần mềm ứng dụng, phần mềm gửi yêu cầu tới hệ QTCSDL, hệ QTCSDL quản trị CSDL", chu: { vi: "Hình 12.1. Các thành phần của một hệ CSDL", en: "Figure 12.1. The parts of a database system" } }],
          [{ p: { vi: "Nhập số báo danh, màn hình hiện ngay họ tên, trường, điểm, kết quả. Ngoài CSDL điểm thi còn cần gì?", en: "You type your candidate number and at once see your name, school, marks and result. Besides the mark database, what else is needed?" } },
           { ds: [
            { vi: "**Hệ cơ sở dữ liệu** gồm ba thành phần: **CSDL**, **hệ QTCSDL** quản trị CSDL đó và các **phần mềm ứng dụng** CSDL.", en: "A **database system** has three parts: the **database**, the **DBMS** that manages it, and the database **applications**." },
            { vi: "Phần mềm ứng dụng tương tác với hệ QTCSDL, giúp người dùng khai thác thông tin thuận tiện (ở đây là trang web tra cứu).", en: "An application talks to the DBMS and helps users get information easily (here, the lookup website)." }
          ] }]
        ] }
      ],
      giang: [["You only see the website. Behind it are the DBMS and the database.", "Em chỉ thấy trang web. Phía sau là hệ QTCSDL và CSDL."]],
      hoiGV: [["Should the lookup website let you change your marks? Which function stops it?", "Trang tra cứu có cho sửa điểm không? Chức năng nào ngăn việc đó?", "Không; kiểm soát quyền truy cập (chỉ cho xem)."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Hệ cơ sở dữ liệu", en: "Period 2 · 2. Database systems" },
      tieu: { vi: "Ví dụ hệ CSDL; hệ QTCSDL khác hệ CSDL thế nào?", en: "Examples; how is a DBMS different from a database system?" },
      khoi: [
        { bang: {
          dau: [{ vi: "Hệ CSDL", en: "System" }, { vi: "CSDL", en: "Database" }, { vi: "Hệ QTCSDL", en: "DBMS" }, { vi: "Phần mềm ứng dụng", en: "Applications" }],
          hang: [
            [{ vi: "Quản lí điểm học sinh", en: "Student marks" }, { vi: "Học sinh, môn học, điểm", en: "Students, subjects, marks" }, { vi: "Ví dụ MySQL", en: "e.g. MySQL" }, { vi: "Sổ điểm điện tử; trang tra cứu cho phụ huynh", en: "The e-mark book; a lookup site for parents" }],
            [{ vi: "Thư viện trường", en: "School library" }, { vi: "Sách, bạn đọc, thẻ, mượn – trả", en: "Books, readers, cards, loans" }, { vi: "Ví dụ SQL Server", en: "e.g. SQL Server" }, { vi: "Phần mềm cho thủ thư; trang tra cứu sách", en: "Librarian software; a book search page" }]
          ] } },
        { ds: [
          { vi: "**Hệ QTCSDL** là **một phần mềm**; một hệ QTCSDL có thể quản trị nhiều CSDL.", en: "A **DBMS** is **one piece of software**; one DBMS can manage many databases." },
          { vi: "**Hệ CSDL** là **cả hệ thống** ba thành phần; hệ QTCSDL chỉ là một thành phần.", en: "A **database system** is the **whole system** of three parts; the DBMS is only one of them." }
        ] }
      ],
      giang: [["Don't mix them up: MySQL is a DBMS, not a database system.", "Đừng nhầm: MySQL là hệ QTCSDL, không phải hệ CSDL."]],
      hoiGV: [["Name the three parts of a supermarket's database system.", "Nêu ba thành phần của hệ CSDL bán hàng ở siêu thị.", "CSDL mặt hàng, hoá đơn, kho; hệ QTCSDL (ví dụ MySQL); phần mềm thu ngân, quản lí kho, trang bán hàng."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 3. Tập trung và phân tán", en: "Period 2 · 3. Centralised and distributed" },
      tieu: { vi: "Hệ CSDL tập trung và hệ CSDL phân tán", en: "Centralised and distributed database systems" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai12/tin11-h12-2.svg", alt: "a) toàn bộ dữ liệu ở một máy chủ; b) dữ liệu ở nhiều trạm nối mạng", chu: { vi: "Hình 12.2. Hệ CSDL tập trung (a) và phân tán (b)", en: "Figure 12.2. Centralised (a) and distributed (b) systems" } }],
          [{ bang: {
            dau: [{ vi: "", en: "" }, { vi: "Tập trung", en: "Centralised" }, { vi: "Phân tán", en: "Distributed" }],
            hang: [
              [{ vi: "Nơi lưu", en: "Stored" }, { vi: "Một máy (một trung tâm dữ liệu)", en: "One computer (one data centre)" }, { vi: "Nhiều máy ở nhiều nơi, nối mạng", en: "Many connected computers in many places" }],
              [{ vi: "Ưu điểm", en: "Strengths" }, { vi: "Đơn giản; dễ nhất quán, bảo mật; bảo trì rẻ", en: "Simple; easy to keep consistent and secure; cheap upkeep" }, { vi: "Dễ mở rộng; tin cậy cao; truy xuất nhanh", en: "Easy to expand; very reliable; fast access" }],
              [{ vi: "Nhược điểm", en: "Weaknesses" }, { vi: "Khó mở rộng; máy chủ hỏng thì cả hệ dừng", en: "Hard to expand; if the server fails, everything stops" }, { vi: "Phức tạp; khó nhất quán, bảo mật; tốn kém", en: "Complex; harder to keep consistent and secure; costly" }]
            ] } }]
        ] },
        { p: { vi: "Thư viện trường thường dùng hệ tập trung; ngân hàng nhiều chi nhánh, bán vé máy bay, mạng xã hội lớn dùng hệ phân tán. “Tập trung” chỉ nói nơi lưu dữ liệu: người dùng vẫn truy cập từ xa được.", en: "A school library usually uses a centralised system; banks with many branches, airline booking and big social networks use distributed ones. “Centralised” is only about where data is stored: users can still access it remotely." } }
      ],
      giang: [["A centralised system is simpler, but a distributed one keeps working when one site fails.", "Hệ tập trung đơn giản hơn, nhưng hệ phân tán vẫn chạy khi một trạm hỏng."]],
      hoiGV: [["In a centralised system, must users sit next to the server?", "Với hệ tập trung, người dùng có phải ngồi cạnh máy chủ không?", "Không; vẫn truy cập từ xa qua mạng, chỉ dữ liệu lưu ở một nơi."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI và hệ quản trị CSDL", en: "AI and database management systems" },
      khoi: [
        { ds: [
          { vi: "Trợ lí AI có thể chuyển câu hỏi bằng lời (“sách nào đã quá hạn?”) thành yêu cầu gửi hệ QTCSDL; người dùng vẫn phải kiểm tra kết quả.", en: "An AI assistant can turn a spoken question (“which books are overdue?”) into a request for the DBMS; users must still check the result." },
          { vi: "AI là một **phần mềm ứng dụng** của hệ CSDL: hệ QTCSDL vẫn kiểm soát quyền truy cập và giao dịch như với mọi phần mềm khác.", en: "AI is just another **application** of the database system: the DBMS still controls access rights and transactions as for any other software." },
          { vi: "Các dịch vụ AI lớn chạy trên hệ CSDL phân tán đặt ở nhiều trung tâm dữ liệu.", en: "Big AI services run on distributed databases in many data centres." }
        ] },
        { hoi: { cau: { vi: "Một bạn đọc nhờ AI của thư viện “xoá cuốn sách Tin học 11”. Hệ thống đúng sẽ…", en: "A reader asks the library's AI to “delete the Informatics 11 book”. A correct system will…" }, chon: [{ vi: "Xoá ngay", en: "Delete it at once" }, { vi: "Từ chối vì bạn đọc chỉ được tra cứu", en: "Refuse, because readers can only search" }, { vi: "Xoá rồi báo thủ thư", en: "Delete it, then tell the librarian" }], dung: 1, giai: { vi: "Kiểm soát quyền truy cập áp dụng cả với AI.", en: "Access control applies to AI as well." } } }
      ],
      giang: [["AI talks to the DBMS like any other application, with the same rules.", "AI trò chuyện với hệ QTCSDL như mọi phần mềm ứng dụng khác, cùng luật lệ."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Hệ QTCSDL là gì? Kể tên hai hệ QTCSDL.", en: "What is a DBMS? Name two." }, dap: { vi: "Phần mềm tạo lập, lưu trữ, cập nhật, truy xuất CSDL và bảo vệ CSDL; ví dụ MySQL, SQL Server.", en: "Software to create, store, update, retrieve and protect a database; e.g. MySQL, SQL Server." } },
          { cau: { vi: "“Ngày kết thúc lớn hơn Ngày bắt đầu” thuộc nhóm chức năng nào?", en: "“End date after start date” belongs to which group?" }, chon: [{ vi: "Định nghĩa dữ liệu", en: "Data definition" }, { vi: "Truy xuất", en: "Retrieving" }, { vi: "Giao diện lập trình", en: "Programming interface" }], dung: 0, dap: { vi: "Định nghĩa dữ liệu (thiết lập ràng buộc).", en: "Data definition (setting a constraint)." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Hệ CSDL gồm những thành phần nào?", en: "What are the parts of a database system?" }, dap: { vi: "CSDL, hệ QTCSDL và các phần mềm ứng dụng CSDL.", en: "The database, the DBMS and the database applications." } },
          { cau: { vi: "Hai bạn cùng mượn cuốn sách cuối cùng: chức năng nào đảm bảo chỉ một bạn mượn được?", en: "Two readers want the last copy: which function makes sure only one gets it?" }, dap: { vi: "Kiểm soát giao dịch.", en: "Transaction control." } },
          { cau: { vi: "Nêu một ưu điểm và một nhược điểm của hệ CSDL phân tán.", en: "Give one strength and one weakness of a distributed system." }, dap: { vi: "Ưu: dễ mở rộng, tin cậy cao. Nhược: phức tạp, tốn kém, khó đảm bảo nhất quán.", en: "Strength: easy to expand, reliable. Weakness: complex, costly, harder to keep consistent." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "MYSQL", hang: [
          { dap: "DBMS", vt: 2, goiY: { vi: "Hệ QTCSDL viết tắt bằng tiếng Anh.", en: "Short for database management system." } },
          { dap: "SECURITY", vt: 7, goiY: { vi: "Bảo mật (tiếng Anh): quyền truy cập, sao lưu thuộc nhóm này.", en: "Access rights and backups belong to this group." } },
          { dap: "DISTRIBUTED", vt: 2, goiY: { vi: "Phân tán (tiếng Anh).", en: "Data stored on many connected computers in different places." } },
          { dap: "QUERY", vt: 0, goiY: { vi: "Truy vấn (tiếng Anh): phần mềm ứng dụng gửi … tới hệ QTCSDL.", en: "Applications send a … to the DBMS to get data." } },
          { dap: "LIBRARY", vt: 0, goiY: { vi: "Thư viện (tiếng Anh): ví dụ CSDL của bài.", en: "Books, readers and cards: the example database of this lesson." } }
        ], loiKet: { vi: "MYSQL – hệ QTCSDL mà các bài thực hành sau sẽ dùng.", en: "MYSQL – the DBMS used in the coming practice lessons." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Hệ QTCSDL là phần mềm có bốn nhóm chức năng: định nghĩa dữ liệu; cập nhật và truy xuất; bảo mật, an toàn; giao diện lập trình ứng dụng.", en: "A DBMS is software with four function groups: data definition; updating and retrieving; security and safety; a programming interface." },
          { vi: "Hệ CSDL gồm CSDL, hệ QTCSDL và các phần mềm ứng dụng CSDL.", en: "A database system has a database, a DBMS and database applications." },
          { vi: "Hệ CSDL tập trung lưu dữ liệu ở một nơi; hệ CSDL phân tán lưu ở nhiều nơi trên mạng.", en: "A centralised system stores data in one place; a distributed system stores it in many places on a network." }
        ] },
        { so: [
          { vi: "Luyện tập SGK: liệt kê chức năng trong từng nhóm; phân tích điểm mạnh, yếu của CSDL phân tán.", en: "Textbook practice: list the functions in each group; analyse the strengths and weaknesses of distributed databases." },
          { vi: "Vận dụng: cho ví dụ một hệ CSDL thực tế, chỉ rõ ba thành phần; tìm tên một số hệ QTCSDL quan hệ thông dụng.", en: "Application: give a real database system and its three parts; look up some common relational DBMSs." },
          { vi: "Hoàn thành Worksheet 12; chuẩn bị Bài 13. Cơ sở dữ liệu quan hệ.", en: "Finish Worksheet 12; prepare for Lesson 13. Relational databases." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 13. Cơ sở dữ liệu quan hệ.", en: "See you in Lesson 13. Relational databases." } }],
      giang: [["Thank you, everyone. See you next lesson.", "Cảm ơn cả lớp. Hẹn gặp lại bài sau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Can a normal user open a database file and read it directly?", "Người dùng thường có mở trực tiếp tệp CSDL đọc được không?", "No, they need special software (cần phần mềm chuyên dụng)."]]}, "7": {"g": [["A database management system, or DBMS, is software for creating and using databases.", "Hệ quản trị CSDL là phần mềm để tạo và sử dụng CSDL."]], "t": [["DBMS", "/ˌdiː biː em ˈes/", "hệ quản trị cơ sở dữ liệu"]]}, "8": {"g": [["Data definition means creating tables and choosing data types.", "Định nghĩa dữ liệu là tạo bảng và chọn kiểu dữ liệu."]], "t": [["data definition", "/ˈdeɪtə ˌdefɪˈnɪʃn/", "định nghĩa dữ liệu"], ["borrow", "/ˈbɒrəʊ/", "mượn"]], "q": [["Which tables does a library database need?", "CSDL thư viện cần những bảng nào?", "Books, Readers and Loans (Sách, Bạn đọc, Mượn trả)."]]}, "9": {"t": [["constraint", "/kənˈstreɪnt/", "ràng buộc"], ["unique", "/juˈniːk/", "duy nhất"]], "m": "Cho HS thử thêm sách trùng mã để thấy hệ quản trị từ chối."}, "10": {"g": [["The DBMS controls who can add, edit or only view data.", "Hệ quản trị kiểm soát ai được thêm, sửa hay chỉ xem dữ liệu."]], "t": [["backup", "/ˈbækʌp/", "sao lưu"]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["A transaction must finish completely or not at all.", "Giao tác phải hoàn tất trọn vẹn hoặc không thực hiện gì."]], "t": [["transaction", "/trænˈzækʃn/", "giao tác"]], "q": [["Why can't both readers borrow the last copy?", "Vì sao hai bạn đọc không thể cùng mượn bản sách cuối?", "The DBMS handles one transaction at a time (xử lí từng giao tác)."]]}, "13": {"l": [["Describe the steps to look up exam results.", "Mô tả các bước tra cứu điểm thi."]], "m": "Nhắc HS chỉ tra cứu bằng số báo danh của chính mình hoặc dữ liệu mẫu."}, "14": {"q": [["Is Excel a DBMS?", "Excel có phải hệ quản trị CSDL không?", "No, it is a spreadsheet, though it can store simple tables (không, là bảng tính)."]]}, "15": {"g": [["In a distributed database, data is stored on many computers in different places.", "Trong CSDL phân tán, dữ liệu lưu trên nhiều máy ở nhiều nơi."]], "t": [["centralised", "/ˈsentrəlaɪzd/", "tập trung"], ["distributed", "/dɪˈstrɪbjuːtɪd/", "phân tán"]]}, "16": {"m": "Nhắc HS kiểm tra lại câu truy vấn do AI tạo trước khi chạy trên dữ liệu thật."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What does DBMS stand for?", "DBMS là viết tắt của gì?", "Database management system."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
