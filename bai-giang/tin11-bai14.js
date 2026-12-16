/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 14. SQL – Ngôn ngữ truy vấn có cấu trúc · soạn 2 tiết (90 phút)
   Nguồn: SGK Tin học 11 KNTT, trang 69–72 (qua trang tóm tắt tin-hoc/tin11-bai14.html). Chưa đối chiếu với tệp PowerPoint Bài 14 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: LỆCH PPCT – theo ghi chú PPCT ngày 15/12 bài này 3 tiết, bài giảng mới soạn 2 tiết (có thể dành tiết 3 cho slide 15 Luyện tập và phần Vận dụng liên kết ba bảng); slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI) là mở rộng.
   Hai chương trình Python dùng mô-đun sqlite3 chạy ngay trên trang (SQLite, cú pháp gần MySQL); SQLite không có GRANT/REVOKE nên phần DCL chỉ trình bày câu lệnh MySQL.
   SGK ghi “Văn Cao (Aid = 1)” ở Hoạt động 1; trong bảng của bài, Văn Cao có mã 2 (giữ như trang tóm tắt).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai14/. */
window.BAI_GIANG = {
  ma: "tin11-bai14",
  tieuDe: { vi: "Bài 14. SQL – Ngôn ngữ truy vấn có cấu trúc", en: "Lesson 14. SQL – Structured Query Language" },
  tomTat: "../tin-hoc/tin11-bai14.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · PPCT ghi 3 tiết, thầy có thể dành tiết 3 cho luyện tập, vận dụng",
    thietBi: {
      gv: [
        { vi: "Phòng máy, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python và SQLite ngay trên trang).", en: "A computer lab, TV (or projector); this bilingual slideshow (Python and SQLite run on the page)." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 14 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 14 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn lại Bài 13: bảng, khoá chính, khoá ngoài, liên kết.", en: "Review Lesson 13: tables, primary keys, foreign keys, joins." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 14 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và đọc to các từ khoá SQL. Lớp khá: Mức 3 – HS đọc một câu truy vấn thành câu tiếng Anh hoàn chỉnh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 14 in English. New classes: Level 1 – only the word list and reading SQL keywords aloud. Stronger classes: Level 3 – Ss read a query aloud as a full English sentence. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 14; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "query", am: "/ˈkwɪəri/", nghia: "truy vấn, câu truy vấn", cau: "A query asks the DBMS for data." },
        { tu: "clause", am: "/klɔːz/", nghia: "mệnh đề", cau: "The WHERE clause chooses the rows." },
        { tu: "select", am: "/sɪˈlekt/", nghia: "chọn, lấy ra", cau: "SELECT the song titles FROM the table." },
        { tu: "insert", am: "/ɪnˈsɜːt/", nghia: "chèn, thêm vào", cau: "INSERT INTO adds new rows." },
        { tu: "update", am: "/ʌpˈdeɪt/", nghia: "cập nhật, sửa", cau: "UPDATE changes values in some rows." },
        { tu: "delete", am: "/dɪˈliːt/", nghia: "xoá", cau: "Never DELETE without WHERE." },
        { tu: "grant", am: "/ɡrɑːnt/", nghia: "cấp (quyền)", cau: "GRANT gives a user a right." },
        { tu: "revoke", am: "/rɪˈvəʊk/", nghia: "thu hồi (quyền)", cau: "REVOKE takes a right back." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Đọc câu truy vấn thành lời", en: "Reading a query aloud" }, mau: ["Select the title from the songs table where the composer code is one.", "Order the results by title."] },
          { chucNang: { vi: "Phân loại", en: "Classifying" }, mau: ["CREATE TABLE belongs to DDL.", "GRANT and REVOKE belong to DCL."] },
          { chucNang: { vi: "Cảnh báo", en: "Warning" }, mau: ["Don't forget WHERE, or every row will be deleted.", "Make sure the key is not repeated, or the row will be rejected."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc từ khoá SQL, đọc câu truy vấn thành câu hoàn chỉnh và đọc thông báo lỗi của hệ QTCSDL khi chạy chương trình.", en: "Ss use English when they read SQL keywords, read queries as full sentences and read DBMS error messages when running programs." }
      },
      c4: {
        content: { vi: "SQL và ba thành phần DDL, DML, DCL; câu truy vấn khởi tạo, cập nhật, truy xuất dữ liệu và kiểm soát quyền.", en: "SQL and its three parts DDL, DML and DCL; queries to create, update and retrieve data and to control rights." },
        communication: { vi: "Đọc câu truy vấn thành lời, phân loại câu lệnh, cảnh báo lỗi bằng mẫu câu ở mục b.", en: "Read queries aloud, classify statements and give warnings with the frames in b)." },
        cognition: { vi: "So sánh cách lập trình và cách truy vấn; viết câu truy vấn theo yêu cầu; dự đoán kết quả và lỗi.", en: "Compare programming with querying; write queries for a task; predict results and errors." },
        culture: { vi: "Cẩn trọng khi xoá, sửa dữ liệu; chỉ cấp quyền vừa đủ cho người dùng.", en: "Be careful when deleting or changing data; give users only the rights they need." }
      },
      phieu: {
        tomTat: [
          "SQL (Structured Query Language) is used to define, update and retrieve data in relational databases. Almost every relational DBMS supports it.",
          "SQL has three parts: DDL (CREATE DATABASE, CREATE TABLE, ALTER TABLE, PRIMARY KEY, FOREIGN KEY), DML (SELECT, INSERT, UPDATE, DELETE) and DCL (GRANT, REVOKE).",
          "SELECT … FROM … WHERE … ORDER BY … retrieves rows; INNER JOIN … ON … links tables.",
          "UPDATE and DELETE need WHERE, or they change every row. GRANT gives rights; REVOKE … FROM takes them back."
        ],
        viDu: {
          de: "Write a query to get the codes and titles of the songs by composer 2, sorted by title.",
          buoc: [
            "Step 1 – Data to get: SELECT Mid, TenBN.",
            "Step 2 – Table and condition: FROM bannhac WHERE Aid = 2.",
            "Step 3 – Sorting: ORDER BY TenBN; → SELECT Mid, TenBN FROM bannhac WHERE Aid = 2 ORDER BY TenBN;"
          ]
        },
        cau: [
          { loai: "chon", de: "Which statement belongs to DCL?", chon: ["CREATE TABLE", "SELECT", "GRANT", "UPDATE"], dung: 2, dap: "C. GRANT." },
          { loai: "ghep", de: "Match each keyword with its job.", cap: [["INSERT", "thêm dòng"], ["UPDATE", "sửa dữ liệu"], ["DELETE", "xoá dòng"], ["REVOKE", "thu hồi quyền"]], dap: "1 – thêm dòng; 2 – sửa dữ liệu; 3 – xoá dòng; 4 – thu hồi quyền." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "SELECT * means all fields.", dung: true }, { en: "DELETE FROM bannhac; deletes only one song.", dung: false }, { en: "VARCHAR(n) has a fixed length of n characters.", dung: false }, { en: "REVOKE uses FROM, not TO.", dung: true }], dap: "T – F – F – T." },
          { loai: "tinh", de: "Six maths averages are 6.50, 8.00, 7.25, 4.00, 6.25 and 9.75. What does SELECT AVG(DTB_Toan) return?", dap: "41.75 : 6 ≈ 6.96." },
          { loai: "giaiThich", de: "Explain in English the difference between writing a Python program and writing an SQL query to get data.", dap: "In Python we describe every step and must know how the file is stored; in SQL we only say what data we want and the DBMS decides how to get it." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 14."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được ba thành phần của SQL và vai trò của mỗi thành phần.", en: "Names the three parts of SQL and what each does." },
          { vi: "Đọc và viết được câu truy vấn CREATE, ALTER, SELECT, INSERT, UPDATE, DELETE đơn giản.", en: "Reads and writes simple CREATE, ALTER, SELECT, INSERT, UPDATE and DELETE queries." },
          { vi: "Đọc được câu GRANT, REVOKE.", en: "Reads GRANT and REVOKE statements." }
        ],
        ngonNgu: [
          { vi: "Đọc câu truy vấn thành câu tiếng Anh hoàn chỉnh.", en: "Reads a query aloud as a full English sentence." },
          { vi: "Dùng đúng query, clause, insert, revoke.", en: "Uses query, clause, insert and revoke correctly." }
        ],
        exit: [
          { vi: "Viết câu truy vấn lấy tên các bản nhạc của nhạc sĩ có Aid = 2.", en: "Write a query for the titles of the songs by composer 2." },
          { vi: "Viết câu thu hồi quyền DELETE trên bảng nhacsi của người dùng mod.", en: "Write a statement to take DELETE on table nhacsi away from user mod." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: truy vấn khác lập trình thế nào?", en: "Warm-up: how is querying different from programming?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy truy vấn chỉ nêu cái cần lấy.", en: "Know the objectives; meet the key words; see that a query only says what to get." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ý kiến của nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["How is SQL different from writing a Python program?", "SQL khác tự viết chương trình Python thế nào?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["Discuss in pairs.", "Thảo luận theo cặp."]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["Which way is shorter?", "Cách nào ngắn hơn?"]] },
          ketLuan: { vi: "GV dẫn vào bài: SQL nêu cái cần lấy, hệ QTCSDL lo cách lấy.", en: "T leads in: SQL says what to get; the DBMS decides how.", noi: [["Say what, not how.", "Nói cần gì, không nói làm thế nào."]] }
        } },
      { ten: { vi: "SQL; khởi tạo CSDL; truy xuất dữ liệu", en: "SQL; creating a database; retrieving data" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Biết ba thành phần của SQL; viết được CREATE, ALTER; đọc và viết SELECT … WHERE … ORDER BY.", en: "Know the three parts of SQL; write CREATE and ALTER; read and write SELECT … WHERE … ORDER BY." },
        noiDung: { vi: "Hoạt động 1; DDL, DML, DCL; câu lệnh khởi tạo và kiểu dữ liệu; chương trình SQLite; bảng mệnh đề DML; Đúng/Sai.", en: "Activity 1; DDL, DML, DCL; creation statements and data types; an SQLite program; the DML clause table; true/false." },
        sanPham: { vi: "Câu tạo bảng casi; kết quả chương trình.", en: "A CREATE TABLE for casi; the program output." },
        toChuc: {
          chuyenGiao: { vi: "GV giao Hoạt động 1 và giảng ba thành phần (slide 7), giảng khởi tạo (slide 8), giao chạy chương trình (slide 9), giảng DML (slide 10).", en: "T sets Activity 1 and explains the three parts (slide 7), explains creation (slide 8), sets the program (slide 9) and explains DML (slide 10).", noi: [["Write a CREATE TABLE statement for the singers table.", "Viết câu tạo bảng ca sĩ."]] },
          thucHien: { vi: "HS viết câu tạo bảng casi, chạy chương trình với Aid khác nhau.", en: "Ss write CREATE TABLE casi and run the program with different Aid values.", noi: [["Type 2, then 4.", "Gõ 2, rồi 4."]] },
          baoCao: { vi: "HS đọc câu truy vấn thành lời; cả lớp chơi Đúng/Sai (slide 11).", en: "Ss read queries aloud; the class plays true/false (slide 11).", noi: [["Read this query aloud in English.", "Đọc câu truy vấn này bằng tiếng Anh."]] },
          ketLuan: { vi: "GV chốt: DDL tạo cấu trúc; SELECT … FROM … WHERE … ORDER BY truy xuất dữ liệu.", en: "T concludes: DDL builds the structure; SELECT … FROM … WHERE … ORDER BY retrieves data.", noi: [["SELECT what, FROM where, WHERE which rows.", "SELECT lấy gì, FROM từ đâu, WHERE dòng nào."]] }
        } },
      { ten: { vi: "Liên kết bảng, cập nhật dữ liệu, kiểm soát quyền", en: "Joins, updating data and controlling rights" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Viết INNER JOIN; viết INSERT, UPDATE, DELETE, dùng hàm AVG; đọc GRANT, REVOKE.", en: "Write INNER JOIN; write INSERT, UPDATE and DELETE, use AVG; read GRANT and REVOKE." },
        noiDung: { vi: "Hình 14.3; chương trình cập nhật dữ liệu và lỗi thiếu WHERE; DCL; luyện tập bảng banthuam; AI.", en: "Figure 14.3; a program on updates and a missing WHERE; DCL; practice with banthuam; AI." },
        sanPham: { vi: "Kết quả chương trình; câu truy vấn luyện tập.", en: "The program output; practice queries." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng liên kết (slide 12), giao chạy chương trình (slide 13), giảng DCL (slide 14), giao luyện tập (slide 15), bàn về AI (slide 16).", en: "T explains joins (slide 12), sets the program (slide 13), explains DCL (slide 14), sets the practice (slide 15) and discusses AI (slide 16).", noi: [["What happens if we forget WHERE?", "Quên WHERE thì sao?"]] },
          thucHien: { vi: "HS chạy chương trình với y rồi n; viết câu truy vấn luyện tập.", en: "Ss run the program with y, then n; write the practice queries.", noi: [["Type n and count the rows left.", "Gõ n rồi đếm số dòng còn lại."]] },
          baoCao: { vi: "Vài HS viết câu truy vấn lên bảng, cả lớp sửa.", en: "Some Ss write queries on the board; the class corrects them.", noi: [["Is the syntax correct?", "Cú pháp đúng chưa?"]] },
          ketLuan: { vi: "GV chốt: INNER JOIN … ON …; UPDATE, DELETE luôn có WHERE; GRANT … TO, REVOKE … FROM.", en: "T concludes: INNER JOIN … ON …; UPDATE and DELETE always with WHERE; GRANT … TO, REVOKE … FROM.", noi: [["Grant to, revoke from.", "Cấp thì TO, thu hồi thì FROM."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ SELECT.", en: "A 6-box game; the SELECT crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá SELECT.", en: "Mystery box answers; the keyword SELECT." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; vận dụng SGK (liên kết ba bảng); chuẩn bị Bài 15.", en: "Key points; the textbook application (joining three tables); preparing for Lesson 15." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 15 (slide 20).", en: "T comments and asks Ss to prepare Lesson 15 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu", en: "Topic 4. Introduction to database systems" },
      tieu: { vi: "Bài 14. SQL – Ngôn ngữ truy vấn có cấu trúc", en: "Lesson 14. SQL – Structured Query Language" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we learn the language that almost every database speaks.", "Chào cả lớp. Hôm nay ta học ngôn ngữ mà hầu như mọi CSDL đều “nói”."],
        ["Lesson 14: SQL, Structured Query Language.", "Bài 14: SQL – Ngôn ngữ truy vấn có cấu trúc."]
      ],
      lenh: [["Open your textbooks to page 69, please.", "Các em mở sách trang 69."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Hiểu CSDL được tạo lập, cập nhật và truy xuất qua SQL.", en: "Understand that databases are created, updated and queried with SQL." },
          { vi: "Biết ba thành phần DDL, DML, DCL và vai trò của mỗi thành phần.", en: "Know the three parts DDL, DML and DCL and what each does." },
          { vi: "Đọc và viết câu truy vấn đơn giản: CREATE, ALTER, SELECT, INSERT, UPDATE, DELETE, GRANT, REVOKE.", en: "Read and write simple queries: CREATE, ALTER, SELECT, INSERT, UPDATE, DELETE, GRANT, REVOKE." }
        ] }
      ],
      giang: [["SQL reads almost like English. That makes today's lesson a language lesson too.", "SQL đọc gần như tiếng Anh, nên bài hôm nay cũng là một bài học ngôn ngữ."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Viết và chạy câu truy vấn SQL trên CSDL thật (SQLite trong trang); đọc thông báo lỗi; cẩn trọng khi xoá, sửa dữ liệu.", en: "Write and run SQL queries on a real database (SQLite in the page); read error messages; be careful when deleting or changing data." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết AI có thể viết câu SQL từ câu hỏi bằng lời; luôn đọc lại, chạy thử trên dữ liệu mẫu trước khi dùng.", en: "Know that AI can write SQL from a spoken question; always read it and test it on sample data before use." }]
          ] } }
      ],
      giang: [["Today you will run real SQL in your browser.", "Hôm nay các em sẽ chạy SQL thật ngay trên trình duyệt."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["query", "/ˈkwɪəri/", "truy vấn"],
            ["clause", "/klɔːz/", "mệnh đề"],
            ["select", "/sɪˈlekt/", "chọn, lấy ra"],
            ["insert", "/ɪnˈsɜːt/", "chèn, thêm vào"],
            ["update", "/ʌpˈdeɪt/", "cập nhật, sửa"],
            ["delete", "/dɪˈliːt/", "xoá"],
            ["grant", "/ɡrɑːnt/", "cấp (quyền)"],
            ["revoke", "/rɪˈvəʊk/", "thu hồi (quyền)"]
          ] } }
      ],
      tu: [["query", "/ˈkwɪəri/", "truy vấn"], ["revoke", "/rɪˈvəʊk/", "thu hồi"]],
      giang: [["SQL can be read as S-Q-L or “sequel”. Query: QUE-ry.", "SQL đọc là S-Q-L hoặc “sequel”. Query nhấn âm đầu."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Truy vấn khác lập trình thế nào?", en: "How is querying different from programming?" },
      khoi: [
        { p: { vi: "Hệ QTCSDL giúp khởi tạo, cập nhật, truy xuất CSDL; ngày nay việc đó chủ yếu làm bằng SQL. Dùng SQL khác gì tự viết chương trình Python?", en: "A DBMS creates, updates and retrieves databases; today this is mostly done with SQL. How is SQL different from writing a Python program?" } },
        { cot: [
          [{ ds: [
            { vi: "**Tự lập trình**: mở tệp, đọc từng dòng, tách trường, so sánh, in kết quả: phải nêu **cách làm** từng bước.", en: "**Programming**: open the file, read each line, split fields, compare, print: you describe **how**, step by step." }
          ] }],
          [{ ds: [
            { vi: "**SQL**: chỉ viết **cái cần lấy** (dữ liệu gì, bảng nào, điều kiện gì); hệ QTCSDL tự lo cách làm.", en: "**SQL**: you only write **what** you want (which data, which table, which condition); the DBMS works out how." }
          ] }]
        ] }
      ],
      giang: [["In a restaurant you order the dish; you don't tell the cook how to make it.", "Vào quán em gọi món, không phải dạy đầu bếp cách nấu."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["query", "truy vấn"],
          ["select", "chọn, lấy ra"],
          ["insert", "thêm vào"],
          ["delete", "xoá"],
          ["grant", "cấp quyền"],
          ["revoke", "thu hồi quyền"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Lợi ích của ngôn ngữ truy vấn", en: "Period 1 · 1. Why use a query language?" },
      tieu: { vi: "Hoạt động 1 và ba thành phần của SQL", en: "Activity 1 and the three parts of SQL" },
      khoi: [
        { p: { vi: "Lấy tên các bản nhạc của một nhạc sĩ: cách 1 viết chương trình đọc từng bản ghi; cách 2 gửi câu truy vấn “CHỌN TenBN TỪ Bản nhạc VỚI Aid = mã cần tìm”. Khác nhau cơ bản là gì?", en: "Get the song titles of one composer: way 1, write a program that reads every record; way 2, send the query “SELECT TenBN FROM Songs WHERE Aid = code”. What is the basic difference?" } },
        { cot: [
          [{ hinh: "tin11-bai14/tin11-h14-2.svg", alt: "Ba thành phần DDL, DML, DCL của SQL", chu: { vi: "Hình 14.2. Ba thành phần chính của SQL", en: "Figure 14.2. The three main parts of SQL" } }],
          [{ bang: {
            dau: [{ vi: "Thành phần", en: "Part" }, { vi: "Dùng để", en: "Used to" }],
            hang: [
              [{ vi: "DDL – định nghĩa dữ liệu", en: "DDL – Data Definition Language" }, { vi: "Tạo CSDL, tạo bảng, khai báo khoá, sửa cấu trúc", en: "Create databases and tables, declare keys, change structure" }],
              [{ vi: "DML – thao tác dữ liệu", en: "DML – Data Manipulation Language" }, { vi: "Thêm, xoá, sửa và truy xuất dữ liệu", en: "Add, delete, change and retrieve data" }],
              [{ vi: "DCL – kiểm soát dữ liệu", en: "DCL – Data Control Language" }, { vi: "Cấp và thu hồi quyền", en: "Give and take back rights" }]
            ] } }]
        ] },
        { p: { vi: "**SQL** là ngôn ngữ định nghĩa, cập nhật, truy xuất dữ liệu trong CSDL quan hệ; được hầu hết hệ QTCSDL hỗ trợ (MySQL, SQL Server, Oracle, PostgreSQL, SQLite…).", en: "**SQL** is the language to define, update and retrieve data in relational databases; almost every DBMS supports it (MySQL, SQL Server, Oracle, PostgreSQL, SQLite…)." } }
      ],
      giang: [["Way 2 only says what we want. That is the power of SQL.", "Cách 2 chỉ nói cần gì. Đó là sức mạnh của SQL."]],
      hoiGV: [["Which way still works if the file format changes?", "Cách nào vẫn dùng được khi cách lưu tệp thay đổi?", "Cách 2: hệ QTCSDL lo việc đọc tệp."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Khởi tạo CSDL (DDL)", en: "Period 1 · 2. Creating a database (DDL)" },
      tieu: { vi: "CREATE, ALTER và kiểu dữ liệu", en: "CREATE, ALTER and data types" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "`CREATE DATABASE music;` – tạo CSDL.", en: "`CREATE DATABASE music;` – create a database." },
            { vi: "`CREATE TABLE bannhac (Mid CHAR(4), Aid INT, TenBN VARCHAR(128));` – tạo bảng.", en: "`CREATE TABLE bannhac (Mid CHAR(4), Aid INT, TenBN VARCHAR(128));` – create a table." },
            { vi: "`ALTER TABLE bannhac ADD PRIMARY KEY (Mid);` – thêm khoá chính.", en: "`ALTER TABLE bannhac ADD PRIMARY KEY (Mid);` – add a primary key." },
            { vi: "`FOREIGN KEY (Aid) REFERENCES nhacsi(Aid)` – khai báo khoá ngoài.", en: "`FOREIGN KEY (Aid) REFERENCES nhacsi(Aid)` – declare a foreign key." }
          ] }],
          [{ bang: {
            dau: [{ vi: "Kiểu", en: "Type" }, { vi: "Ý nghĩa", en: "Meaning" }],
            hang: [
              ["CHAR(n)", { vi: "Xâu dài cố định n kí tự", en: "Text of exactly n characters" }],
              ["VARCHAR(n)", { vi: "Xâu dài thay đổi, tối đa n", en: "Text of up to n characters" }],
              ["BOOLEAN", { vi: "Đúng/Sai", en: "True/false" }],
              ["INT", { vi: "Số nguyên", en: "Integer" }],
              ["REAL", { vi: "Số thực", en: "Real number" }],
              ["DATE", { vi: "Ngày 'YYYY-MM-DD'", en: "Date 'YYYY-MM-DD'" }],
              ["TIME", { vi: "Giờ 'HH:MM:SS'", en: "Time 'HH:MM:SS'" }]
            ] } }]
        ] }
      ],
      giang: [["CREATE builds, ALTER changes. Every field needs a data type.", "CREATE để tạo, ALTER để sửa. Mỗi trường cần một kiểu dữ liệu."]],
      hoiGV: [["Write the statement to create table casi with Sid and TenCS.", "Viết câu tạo bảng casi gồm Sid và TenCS.", "CREATE TABLE casi (Sid CHAR(2), TenCS VARCHAR(64)); rồi ALTER TABLE casi ADD PRIMARY KEY (Sid);"]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: chạy SQL thật với SQLite (Python)", en: "Hands-on: running real SQL with SQLite (Python)" },
      khoi: [
        { so: [
          { vi: "Chương trình tạo CSDL music trong bộ nhớ, thêm dữ liệu, rồi chạy câu SELECT … WHERE … ORDER BY.", en: "The program creates the music database in memory, adds data, then runs SELECT … WHERE … ORDER BY." },
          { vi: "Gõ mã nhạc sĩ (1, 2, 3, 4). Lần đầu bấm Chạy có thể chờ vài giây để nạp SQLite.", en: "Type a composer code (1, 2, 3, 4). The first run may take a few seconds to load SQLite." }
        ] },
        { py: "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE nhacsi (Aid INT PRIMARY KEY, TenNS VARCHAR(64))\")\ndb.execute(\"CREATE TABLE bannhac (Mid CHAR(4) PRIMARY KEY, Aid INT, TenBN VARCHAR(128))\")\ndb.executemany(\"INSERT INTO nhacsi VALUES (?, ?)\",\n    [(1, \"Đỗ Nhuận\"), (2, \"Văn Cao\"), (3, \"Hoàng Việt\"), (4, \"Nguyễn Tài Tuệ\")])\ndb.executemany(\"INSERT INTO bannhac VALUES (?, ?, ?)\",\n    [(\"0001\", 1, \"Du kích sông Thao\"), (\"0002\", 2, \"Trường ca sông Lô\"),\n     (\"0003\", 3, \"Tình ca\"), (\"0004\", 4, \"Xa khơi\"),\n     (\"0005\", 1, \"Việt Nam quê hương tôi\"), (\"0006\", 2, \"Tiến về Hà Nội\")])\n\naid = int(input(\"Composer code (Aid): \"))\nsql = \"SELECT Mid, TenBN FROM bannhac WHERE Aid = ? ORDER BY TenBN\"\nprint(sql)\nfor row in db.execute(sql, (aid,)):\n    print(row)\nprint(\"COUNT:\", db.execute(\"SELECT COUNT(*) FROM bannhac WHERE Aid = ?\", (aid,)).fetchone()[0])", vao: "1" },
        { hoi: { cau: { vi: "Muốn sắp xếp tên bản nhạc giảm dần, thêm gì vào ORDER BY TenBN?", en: "To sort titles in descending order, what do we add to ORDER BY TenBN?" }, chon: [{ vi: "ASC", en: "ASC" }, { vi: "DESC", en: "DESC" }, { vi: "WHERE", en: "WHERE" }], dung: 1, giai: { vi: "ORDER BY TenBN DESC.", en: "ORDER BY TenBN DESC." } } }
      ],
      giang: [["Python sends the query; SQLite, a small DBMS, finds the rows.", "Python gửi câu truy vấn; SQLite, một hệ QTCSDL nhỏ, tìm các dòng."]],
      lenh: [["Run it with 1, then with 2.", "Chạy với 1, rồi với 2."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · 3. Cập nhật và truy xuất (DML)", en: "Period 1 · 3. Updating and retrieving (DML)" },
      tieu: { vi: "Các mệnh đề truy xuất và câu lệnh cập nhật", en: "Retrieval clauses and update statements" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Mệnh đề", en: "Clause" }, { vi: "Ý nghĩa", en: "Meaning" }],
            hang: [
              ["SELECT …", { vi: "Các trường cần lấy (* là tất cả)", en: "Fields to get (* means all)" }],
              ["FROM …", { vi: "Lấy từ bảng nào", en: "Which table" }],
              ["WHERE …", { vi: "Chỉ chọn dòng thoả điều kiện", en: "Only rows that meet a condition" }],
              ["ORDER BY …", { vi: "Sắp xếp (thêm DESC để giảm dần)", en: "Sort (add DESC for descending)" }],
              ["INNER JOIN … ON …", { vi: "Liên kết bảng theo điều kiện", en: "Join tables on a condition" }]
            ] } }],
          [{ ds: [
            { vi: "`INSERT INTO nhacsi VALUES (5, 'Phú Quang');` – thêm dòng.", en: "`INSERT INTO nhacsi VALUES (5, 'Phu Quang');` – add a row." },
            { vi: "`UPDATE nhacsi SET TenNS = 'Hoàng Hiệp' WHERE Aid = 6;` – sửa.", en: "`UPDATE nhacsi SET TenNS = 'Hoang Hiep' WHERE Aid = 6;` – change." },
            { vi: "`DELETE FROM bannhac WHERE Mid = '0005';` – xoá.", en: "`DELETE FROM bannhac WHERE Mid = '0005';` – delete." },
            { vi: "Hàm: `AVG`, `COUNT`, `SUM`, `MAX`, `MIN`.", en: "Functions: `AVG`, `COUNT`, `SUM`, `MAX`, `MIN`." }
          ] }]
        ] }
      ],
      giang: [["Text values go inside straight single quotes.", "Giá trị xâu đặt trong dấu nháy đơn thẳng."]],
      hoiGV: [["Write a query to get every row of nhacsi.", "Viết câu lấy mọi dòng của bảng nhacsi.", "SELECT * FROM nhacsi;"]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "CREATE TABLE thuộc nhóm DDL.", en: "CREATE TABLE belongs to DDL.", dung: true },
          { vi: "SELECT * nghĩa là lấy dòng đầu tiên.", en: "SELECT * means take the first row.", dung: false, giai: { vi: "* là lấy tất cả các trường.", en: "* means all fields." } },
          { vi: "VARCHAR(64) chứa xâu tối đa 64 kí tự.", en: "VARCHAR(64) holds text of up to 64 characters.", dung: true },
          { vi: "ORDER BY dùng để lọc dòng.", en: "ORDER BY is used to filter rows.", dung: false, giai: { vi: "Lọc là WHERE; ORDER BY để sắp xếp.", en: "WHERE filters; ORDER BY sorts." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Liên kết bảng", en: "Period 2 · 3. Joining tables" },
      tieu: { vi: "INNER JOIN … ON …", en: "INNER JOIN … ON …" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai14/tin11-h14-3.svg", alt: "Liên kết bảng bannhac và nhacsi theo trường Aid", chu: { vi: "Hình 14.3. Liên kết bannhac và nhacsi theo Aid", en: "Figure 14.3. Joining bannhac and nhacsi on Aid" } }],
          [{ ds: [
            { vi: "Lấy tên bản nhạc cùng tên nhạc sĩ: `SELECT bannhac.TenBN, nhacsi.TenNS FROM bannhac INNER JOIN nhacsi ON bannhac.Aid = nhacsi.Aid;`", en: "Song titles with composer names: `SELECT bannhac.TenBN, nhacsi.TenNS FROM bannhac INNER JOIN nhacsi ON bannhac.Aid = nhacsi.Aid;`" },
            { vi: "Dùng nhiều bảng thì viết **tên_bảng.tên_trường**.", en: "With several tables, write **table.field**." },
            { vi: "Cách khác: `FROM bannhac, nhacsi WHERE bannhac.Aid = nhacsi.Aid` – kết quả như nhau.", en: "Another way: `FROM bannhac, nhacsi WHERE bannhac.Aid = nhacsi.Aid` – same result." }
          ] }]
        ] }
      ],
      giang: [["JOIN uses the foreign key from Lesson 13.", "JOIN dùng khoá ngoài đã học ở Bài 13."]],
      hoiGV: [["What happens if we forget the ON condition?", "Quên điều kiện ON thì sao?", "Mọi dòng bảng này ghép với mọi dòng bảng kia: rất nhiều dòng vô nghĩa."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: thêm, sửa, xoá, tính trung bình (Python + SQLite)", en: "Hands-on: insert, update, delete and average (Python + SQLite)" },
      khoi: [
        { so: [
          { vi: "Chương trình chạy INSERT, UPDATE, thử thêm khoá trùng, tính AVG.", en: "The program runs INSERT and UPDATE, tries a repeated key and calculates AVG." },
          { vi: "Cuối cùng gõ **y** (xoá có WHERE) hoặc **n** (quên WHERE) và so sánh số dòng còn lại.", en: "Finally type **y** (delete with WHERE) or **n** (forget WHERE) and compare the rows left." }
        ] },
        { py: "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE nhacsi (Aid INT PRIMARY KEY, TenNS VARCHAR(64))\")\ndb.executemany(\"INSERT INTO nhacsi VALUES (?, ?)\",\n    [(1, \"Đỗ Nhuận\"), (2, \"Văn Cao\"), (3, \"Hoàng Việt\"), (4, \"Nguyễn Tài Tuệ\")])\ndb.execute(\"INSERT INTO nhacsi VALUES (5, 'Phú Quang'), (6, 'Phan Huỳnh Điểu')\")\ndb.execute(\"UPDATE nhacsi SET TenNS = 'Hoàng Hiệp' WHERE Aid = 6\")\nfor row in db.execute(\"SELECT * FROM nhacsi\"):\n    print(row)\n\ntry:\n    db.execute(\"INSERT INTO nhacsi VALUES (2, 'Someone')\")\nexcept sqlite3.IntegrityError as e:\n    print(\"Rejected:\", e)\n\ndb.execute(\"CREATE TABLE diemtoan (DTB_Toan REAL)\")\ndb.executemany(\"INSERT INTO diemtoan VALUES (?)\", [(6.5,), (8.0,), (7.25,), (4.0,), (6.25,), (9.75,)])\navg = db.execute(\"SELECT AVG(DTB_Toan) FROM diemtoan\").fetchone()[0]\nprint(\"AVG:\", round(avg, 2))\n\nif input(\"Delete Aid 6 with WHERE? (y/n) \") == \"y\":\n    db.execute(\"DELETE FROM nhacsi WHERE Aid = 6\")\nelse:\n    db.execute(\"DELETE FROM nhacsi\")      # forgot WHERE!\nprint(\"Rows left:\", db.execute(\"SELECT COUNT(*) FROM nhacsi\").fetchone()[0])", vao: "n" },
        { hoi: { cau: { vi: "Vì sao câu INSERT với Aid = 2 bị từ chối?", en: "Why is the INSERT with Aid = 2 rejected?" }, chon: [{ vi: "Trùng khoá chính", en: "The primary key is repeated" }, { vi: "Sai kiểu dữ liệu", en: "Wrong data type" }, { vi: "Thiếu WHERE", en: "WHERE is missing" }], dung: 0, giai: { vi: "Aid là khoá chính, đã có nhạc sĩ mã 2.", en: "Aid is the primary key and composer 2 already exists." } } }
      ],
      giang: [["Without WHERE, DELETE wipes the whole table.", "Thiếu WHERE, DELETE xoá sạch cả bảng."]],
      lenh: [["Run with n, then with y. Count the rows.", "Chạy với n, rồi với y. Đếm số dòng."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 4. Kiểm soát quyền (DCL)", en: "Period 2 · 4. Controlling rights (DCL)" },
      tieu: { vi: "GRANT và REVOKE", en: "GRANT and REVOKE" },
      khoi: [
        { ds: [
          { vi: "`GRANT <quyền> ON <đối tượng> TO <người dùng>` – cấp quyền.", en: "`GRANT <right> ON <object> TO <user>` – give a right." },
          { vi: "`REVOKE <quyền> ON <đối tượng> FROM <người dùng>` – thu hồi quyền.", en: "`REVOKE <right> ON <object> FROM <user>` – take a right back." },
          { vi: "Quyền: SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER… Đối tượng: `music.*` (mọi bảng) hoặc `music.bannhac`.", en: "Rights: SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER… Objects: `music.*` (all tables) or `music.bannhac`." }
        ] },
        { bang: {
          dau: [{ vi: "Câu lệnh (MySQL)", en: "Statement (MySQL)" }, { vi: "Ý nghĩa", en: "Meaning" }],
          hang: [
            ["GRANT SELECT ON music.* TO 'guest';", { vi: "Cho guest xem mọi bảng", en: "guest may view every table" }],
            ["REVOKE CREATE, ALTER ON music.bannhac FROM 'mod';", { vi: "Thu quyền tạo, sửa bảng bannhac của mod", en: "mod can no longer create or alter bannhac" }],
            ["GRANT UPDATE ON music.* TO 'mod';", { vi: "Cho mod sửa mọi bảng", en: "mod may update every table" }]
          ] } }
      ],
      giang: [["Grant to, revoke from.", "Cấp thì TO, thu hồi thì FROM."]],
      hoiGV: [["Take DELETE on table nhacsi away from mod.", "Thu hồi quyền DELETE trên bảng nhacsi của mod.", "REVOKE DELETE ON music.nhacsi FROM 'mod';"]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 5. Luyện tập", en: "Period 2 · 5. Practice" },
      tieu: { vi: "Bảng Bản thu âm (banthuam)", en: "The Recordings table (banthuam)" },
      khoi: [
        { so: [
          { vi: "Viết câu tạo bảng banthuam (Mid, Sid) như Bài 13.", en: "Write a query to create banthuam (Mid, Sid) as in Lesson 13." },
          { vi: "Viết câu tạo khoá ngoài Mid và Sid cho bảng banthuam.", en: "Write queries for the foreign keys Mid and Sid of banthuam." },
          { vi: "Lấy Mid, Sid của banthuam và TenBN của bannhac trong liên kết hai bảng.", en: "Get Mid, Sid from banthuam and TenBN from bannhac by joining the two tables." }
        ] },
        { ds: [
          { vi: "`CREATE TABLE banthuam (Mid CHAR(4), Sid CHAR(2));`", en: "`CREATE TABLE banthuam (Mid CHAR(4), Sid CHAR(2));`" },
          { vi: "`ALTER TABLE banthuam ADD FOREIGN KEY (Mid) REFERENCES bannhac(Mid);` (tương tự với Sid và casi)", en: "`ALTER TABLE banthuam ADD FOREIGN KEY (Mid) REFERENCES bannhac(Mid);` (the same for Sid and casi)" },
          { vi: "`SELECT banthuam.Mid, banthuam.Sid, bannhac.TenBN FROM banthuam INNER JOIN bannhac ON banthuam.Mid = bannhac.Mid;`", en: "`SELECT banthuam.Mid, banthuam.Sid, bannhac.TenBN FROM banthuam INNER JOIN bannhac ON banthuam.Mid = bannhac.Mid;`" }
        ] }
      ],
      giang: [["Try first, then check with the answers.", "Các em làm trước rồi đối chiếu đáp án."]],
      hoiGV: [["Why must Mid in banthuam be CHAR(4)?", "Vì sao Mid trong banthuam phải là CHAR(4)?", "Kiểu khoá ngoài phải giống kiểu trường được tham chiếu (Mid của bannhac)."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI viết SQL giúp em?", en: "Can AI write SQL for you?" },
      khoi: [
        { ds: [
          { vi: "Trợ lí AI có thể chuyển câu hỏi “Văn Cao viết những bài nào?” thành câu SELECT có JOIN.", en: "An AI assistant can turn “Which songs did Van Cao write?” into a SELECT with a JOIN." },
          { vi: "AI có thể viết sai tên bảng, quên WHERE trong UPDATE/DELETE. **Đọc lại và chạy thử trên dữ liệu mẫu** trước khi dùng thật.", en: "AI may use wrong table names or forget WHERE in UPDATE/DELETE. **Read it and test on sample data** before real use." },
          { vi: "Không dán mật khẩu, dữ liệu cá nhân vào công cụ AI công cộng; chỉ mô tả cấu trúc bảng.", en: "Don't paste passwords or personal data into public AI tools; describe only the table structure." }
        ] },
        { hoi: { cau: { vi: "AI đưa câu: DELETE FROM nhacsi; để “xoá nhạc sĩ mã 6”. Em làm gì?", en: "AI gives: DELETE FROM nhacsi; to “delete composer 6”. What do you do?" }, chon: [{ vi: "Chạy ngay", en: "Run it at once" }, { vi: "Sửa thành ... WHERE Aid = 6; rồi thử trên dữ liệu mẫu", en: "Fix it to ... WHERE Aid = 6; then test on sample data" }, { vi: "Xoá cả CSDL", en: "Drop the whole database" }], dung: 1, giai: { vi: "Thiếu WHERE sẽ xoá mọi dòng.", en: "Without WHERE every row is deleted." } } }
      ],
      giang: [["AI writes the draft; you are responsible for running it.", "AI viết nháp; em chịu trách nhiệm khi chạy."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "SQL là viết tắt của cụm từ nào? Dùng để làm gì?", en: "What does SQL stand for? What is it for?" }, dap: { vi: "Structured Query Language; định nghĩa, cập nhật, truy xuất dữ liệu trong CSDL quan hệ.", en: "Structured Query Language; to define, update and retrieve data in relational databases." } },
          { cau: { vi: "Câu thêm khoá chính Mid cho bảng bannhac?", en: "The statement to add the primary key Mid to bannhac?" }, chon: [{ vi: "ALTER TABLE bannhac ADD PRIMARY KEY (Mid);", en: "ALTER TABLE bannhac ADD PRIMARY KEY (Mid);" }, { vi: "UPDATE bannhac SET Mid = KEY;", en: "UPDATE bannhac SET Mid = KEY;" }, { vi: "GRANT KEY ON bannhac;", en: "GRANT KEY ON bannhac;" }], dung: 0, dap: { vi: "ALTER TABLE bannhac ADD PRIMARY KEY (Mid);", en: "ALTER TABLE bannhac ADD PRIMARY KEY (Mid);" } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "SELECT TenBN FROM bannhac WHERE Aid = 2; cho kết quả gì?", en: "What does SELECT TenBN FROM bannhac WHERE Aid = 2; return?" }, dap: { vi: "Trường ca sông Lô và Tiến về Hà Nội.", en: "The two songs by composer 2 (0002 and 0006)." } },
          { cau: { vi: "CHAR(n) và VARCHAR(n) khác nhau thế nào?", en: "How are CHAR(n) and VARCHAR(n) different?" }, dap: { vi: "CHAR cố định n kí tự; VARCHAR thay đổi, tối đa n.", en: "CHAR is exactly n characters; VARCHAR is up to n." } },
          { cau: { vi: "Viết câu thu hồi quyền INSERT trên mọi bảng của music của mod.", en: "Take INSERT on all music tables away from mod." }, dap: { vi: "REVOKE INSERT ON music.* FROM 'mod';", en: "REVOKE INSERT ON music.* FROM 'mod';" } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "SELECT", hang: [
          { dap: "SQL", vt: 0, goiY: { vi: "Ngôn ngữ truy vấn có cấu trúc (viết tắt).", en: "Structured Query Language, in short." } },
          { dap: "WHERE", vt: 2, goiY: { vi: "Mệnh đề chọn dòng thoả điều kiện.", en: "The clause that chooses rows by a condition." } },
          { dap: "ALTER", vt: 1, goiY: { vi: "Câu lệnh sửa định nghĩa bảng: … TABLE.", en: "… TABLE changes a table's definition." } },
          { dap: "DELETE", vt: 1, goiY: { vi: "Câu lệnh xoá dòng, nhớ đi kèm WHERE.", en: "Removes rows; always use it with WHERE." } },
          { dap: "CREATE", vt: 0, goiY: { vi: "Câu lệnh tạo CSDL, tạo bảng.", en: "Makes a new database or table." } },
          { dap: "GRANT", vt: 4, goiY: { vi: "Câu lệnh cấp quyền.", en: "Gives a user a right." } }
        ], loiKet: { vi: "SELECT – câu truy vấn dùng nhiều nhất của SQL.", en: "SELECT – the most used SQL query." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "SQL định nghĩa, cập nhật, truy xuất dữ liệu trong CSDL quan hệ; gồm DDL, DML, DCL.", en: "SQL defines, updates and retrieves data in relational databases; it has DDL, DML and DCL." },
          { vi: "DDL: CREATE DATABASE, CREATE TABLE, ALTER TABLE, PRIMARY KEY, FOREIGN KEY … REFERENCES.", en: "DDL: CREATE DATABASE, CREATE TABLE, ALTER TABLE, PRIMARY KEY, FOREIGN KEY … REFERENCES." },
          { vi: "DML: SELECT … FROM … WHERE … ORDER BY; INNER JOIN … ON; INSERT, UPDATE, DELETE (nhớ WHERE). DCL: GRANT … TO, REVOKE … FROM.", en: "DML: SELECT … FROM … WHERE … ORDER BY; INNER JOIN … ON; INSERT, UPDATE, DELETE (remember WHERE). DCL: GRANT … TO, REVOKE … FROM." }
        ] },
        { so: [
          { vi: "Vận dụng SGK: liên kết ba bảng banthuam, bannhac, casi, lấy Mid, Sid, TenBN, TenCS.", en: "Textbook application: join banthuam, bannhac and casi to get Mid, Sid, TenBN and TenCS." },
          { vi: "Hoàn thành Worksheet 14.", en: "Finish Worksheet 14." },
          { vi: "Chuẩn bị Bài 15. Bảo mật và an toàn hệ cơ sở dữ liệu.", en: "Prepare for Lesson 15. Database system security and safety." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 15. Bảo mật và an toàn hệ cơ sở dữ liệu.", en: "See you in Lesson 15. Database system security and safety." } }],
      giang: [["Thank you, everyone. See you next lesson.", "Cảm ơn cả lớp. Hẹn gặp lại bài sau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["With SQL, do you tell the computer how to find data or what data you want?", "Với SQL, em bảo máy cách tìm hay dữ liệu cần lấy?", "What data you want (dữ liệu cần lấy)."]], "t": [["query", "/ˈkwɪəri/", "truy vấn"]]}, "7": {"g": [["SQL has three parts: defining, updating and retrieving data.", "SQL có ba phần: định nghĩa, cập nhật và truy xuất dữ liệu."]], "t": [["SQL", "/ˌes kjuː ˈel/", "ngôn ngữ truy vấn có cấu trúc"]]}, "8": {"t": [["CREATE", "/kriˈeɪt/", "tạo"], ["ALTER", "/ˈɔːltə/", "sửa cấu trúc"]], "q": [["Which statement adds a new column to a table?", "Câu lệnh nào thêm cột mới vào bảng?", "ALTER TABLE … ADD …"]]}, "9": {"l": [["Run the program and read the result aloud.", "Chạy chương trình và đọc to kết quả."]], "m": "SQLite có sẵn trong Python, không cần cài; HS có thể sửa câu truy vấn và chạy lại."}, "10": {"g": [["SELECT chooses fields, FROM chooses tables, WHERE gives the condition.", "SELECT chọn trường, FROM chọn bảng, WHERE nêu điều kiện."]], "t": [["clause", "/klɔːz/", "mệnh đề"], ["condition", "/kənˈdɪʃn/", "điều kiện"]], "q": [["How do you sort the result by title?", "Sắp xếp kết quả theo tên bài hát thế nào?", "ORDER BY title"]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["INNER JOIN combines rows from two tables where the keys match.", "INNER JOIN ghép các hàng của hai bảng có khoá khớp nhau."]], "t": [["join", "/dʒɔɪn/", "kết nối"]]}, "13": {"q": [["Why is the repeated INSERT refused?", "Vì sao lệnh INSERT lặp bị từ chối?", "The primary key value already exists (trùng khoá chính)."]]}, "14": {"t": [["grant", "/ɡrɑːnt/", "cấp quyền"], ["revoke", "/rɪˈvəʊk/", "thu hồi quyền"]]}, "15": {"l": [["Write the CREATE TABLE statement in your notebook first.", "Viết câu CREATE TABLE vào vở trước."]]}, "16": {"g": [["AI can write SQL, but you must read it before running it.", "AI viết được SQL, nhưng em phải đọc kĩ trước khi chạy."]], "q": [["Why is a DELETE written by AI dangerous?", "Vì sao lệnh DELETE do AI viết có thể nguy hiểm?", "A wrong WHERE can delete too much data (WHERE sai có thể xoá nhầm nhiều)."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["Which clause gives the condition in a query?", "Mệnh đề nào nêu điều kiện trong truy vấn?", "WHERE"]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
