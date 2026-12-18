/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 23. Thực hành truy xuất dữ liệu qua liên kết các bảng · 2 tiết (90 phút) · Chủ đề 6
   Nguồn: SGK Tin học 11 KNTT trang 109–112 (qua trang tóm tắt tin-hoc/tin11-bai23.html). Chưa đối chiếu với tệp PowerPoint Bài 23 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: bảng theloai và cách xếp thể loại chỉ là ví dụ của trang tóm tắt (SGK hỏi tenTheloai ở phần Luyện tập); LEFT JOIN (slide 14) là mở rộng, SGK không yêu cầu;
   slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI) là mở rộng; dữ liệu huyện trước 01/7/2025 (đã ghi chú). Hai chương trình Python chạy SQLite trong trang (thông báo lỗi của SQLite hơi khác MySQL, đã ghi chú).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai23/. */
window.BAI_GIANG = {
  ma: "tin11-bai23",
  tieuDe: { vi: "Bài 23. Thực hành truy xuất dữ liệu qua liên kết các bảng", en: "Lesson 23. Practice: retrieving data through linked tables" },
  tomTat: "../tin-hoc/tin11-bai23.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Phòng máy có MySQL, HeidiSQL và CSDL mymusic đủ dữ liệu bốn bảng (Bài 19–22); ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy SQL ngay trên trang).", en: "A computer lab with MySQL, HeidiSQL and mymusic with data in all four tables (Lessons 19–22); TV (or projector); this bilingual slideshow (SQL runs on the page)." },
        { vi: "Câu lệnh tạo bảng theloai (slide 15) để HS chép; phiếu từ vựng và Worksheet 23 (Phụ lục 2, 3).", en: "The statements that create theloai (slide 15) for Ss to copy; the vocabulary handout and Worksheet 23 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn Bài 21, 22: SELECT, WHERE, ORDER BY; khoá ngoài của bannhac, banthuam.", en: "Review Lessons 21 and 22: SELECT, WHERE, ORDER BY; the foreign keys of bannhac and banthuam." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, từ khoá SQL tiếng Anh và một phần Worksheet 23. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và đọc to câu lệnh. Lớp khá: Mức 3 – HS đọc câu truy vấn thành câu tiếng Anh hoàn chỉnh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, English SQL keywords and part of Worksheet 23. New classes: Level 1 – only the word list and reading statements aloud. Stronger classes: Level 3 – Ss read a query as a full English sentence. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 23 và từ khoá SQL; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "join", am: "/dʒɔɪn/", nghia: "ghép, nối (bảng)", cau: "We join bannhac with nhacsi." },
        { tu: "inner", am: "/ˈɪnə(r)/", nghia: "bên trong (INNER JOIN: ghép trong)", cau: "INNER JOIN keeps only matching rows." },
        { tu: "match", am: "/mætʃ/", nghia: "khớp, tương ứng", cau: "Each song matches one composer." },
        { tu: "alias", am: "/ˈeɪliəs/", nghia: "bí danh, tên ngắn", cau: "bt is an alias for banthuam." },
        { tu: "ambiguous", am: "/æmˈbɪɡjuəs/", nghia: "mơ hồ, không rõ ràng", cau: "Column idNhacsi is ambiguous." },
        { tu: "condition", am: "/kənˈdɪʃn/", nghia: "điều kiện", cau: "The join condition comes after ON." },
        { tu: "genre", am: "/ˈʒɒnrə/", nghia: "thể loại", cau: "Tinh ca is in the lyrical genre." },
        { tu: "combine", am: "/kəmˈbaɪn/", nghia: "kết hợp", cau: "Combine two conditions with AND." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Đọc câu truy vấn", en: "Reading a query" }, mau: ["Select the title and the composer from bannhac joined with nhacsi on the composer id.", "Show only the rows where the singer is Le Dung."] },
          { chucNang: { vi: "Giải thích điều kiện ghép", en: "Explaining a join condition" }, mau: ["The foreign key … must equal the primary key …", "Each row of … matches exactly one row of …"] },
          { chucNang: { vi: "Sửa lỗi", en: "Fixing an error" }, mau: ["The column is ambiguous, so we add the table name.", "Without ON, every row joins every row."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc từ khoá JOIN, ON, AS và khi giải thích kết quả truy vấn trong chương trình chạy trên trang.", en: "Ss use English when they read the keywords JOIN, ON and AS and explain query results in the program on the page." }
      },
      c4: {
        content: { vi: "Truy xuất dữ liệu từ nhiều bảng bằng SELECT … FROM … INNER JOIN … ON …; điều kiện ghép khoá ngoài = khoá chính; viết tên_bảng.tên_trường, bí danh; kết hợp WHERE, ORDER BY; ghép n bảng cần n − 1 JOIN.", en: "Retrieving data from several tables with SELECT … FROM … INNER JOIN … ON …; the join condition foreign key = primary key; table.field and aliases; combining WHERE and ORDER BY; n tables need n − 1 JOINs." },
        communication: { vi: "Dùng mẫu câu ở mục b để đọc câu truy vấn, giải thích điều kiện ghép, sửa lỗi.", en: "Use the frames in b) to read queries, explain join conditions and fix errors." },
        cognition: { vi: "Lần theo đường liên kết giữa các bảng; dự đoán kết quả; phát hiện lỗi ghép sai cặp trường hay quên ON.", en: "Follow the links between tables; predict results; spot a wrong join pair or a missing ON." },
        culture: { vi: "Bài hát, ca sĩ, nhạc sĩ Việt Nam; tên tỉnh, quận ở nước ta.", en: "Vietnamese songs, singers and composers; names of our provinces and districts." }
      },
      phieu: {
        tomTat: [
          "Data in linked tables is retrieved with SELECT … FROM … INNER JOIN … ON …; after ON we write foreign key = the primary key it refers to.",
          "INNER JOIN keeps only pairs of rows that match the condition; joining n tables needs n − 1 JOIN clauses.",
          "A field name found in two tables must be written as table.field; aliases (AS) make statements shorter and results easier to read.",
          "WHERE and ORDER BY are written after the JOIN part, in the order SELECT → FROM … JOIN … ON → WHERE → ORDER BY."
        ],
        viDu: {
          de: "List the songs by Van Cao with the composer name, sorted by title.",
          buoc: [
            "Step 1 – The title is in bannhac, the composer name is in nhacsi.",
            "Step 2 – Join them: FROM bannhac INNER JOIN nhacsi ON bannhac.idNhacsi = nhacsi.idNhacsi.",
            "Step 3 – Add WHERE nhacsi.tenNhacsi = 'Van Cao' (with the accent) and ORDER BY bannhac.tenBannhac: Tien ve Ha Noi, Truong ca song Lo."
          ]
        },
        cau: [
          { loai: "chon", de: "How many JOIN clauses do you need to join banthuam, bannhac and casi?", chon: ["1", "2", "3", "4"], dung: 1, dap: "B. Two: three tables need 3 − 1 = 2 JOINs." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["join", "ghép bảng"], ["alias", "bí danh"], ["ambiguous", "mơ hồ"], ["genre", "thể loại"]], dap: "1 – ghép bảng; 2 – bí danh; 3 – mơ hồ; 4 – thể loại." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "The join condition is usually foreign key = primary key.", dung: true }, { en: "WHERE must be written before INNER JOIN.", dung: false }, { en: "Composers with no songs appear in an INNER JOIN of nhacsi and bannhac.", dung: false }, { en: "After giving banthuam the alias bt, we write bt.idBanthuam.", dung: true }], dap: "T – F – F – T." },
          { loai: "tinh", de: "If you forget ON when joining bannhac (8 rows) and nhacsi (7 rows), how many rows does MySQL return?", dap: "8 × 7 = 56 rows: every row is joined with every row." },
          { loai: "giaiThich", de: "Explain in English why the singer Tan Nhan query returns two rows.", dap: "Tan Nhan has idCasi 3; banthuam has two rows with idCasi 3 (recordings 4 and 8), which match the songs Xa khoi and Tieng hat giua rung Pac Bo." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 23, trang 109–112."
      },
      danhGia: {
        vatLi: [
          { vi: "Viết và chạy được truy vấn INNER JOIN hai bảng trong HeidiSQL.", en: "Writes and runs a two-table INNER JOIN in HeidiSQL." },
          { vi: "Ghép được ba bảng trở lên, kết hợp WHERE, ORDER BY.", en: "Joins three or more tables with WHERE and ORDER BY." },
          { vi: "Sửa được lỗi tên trường mơ hồ và lỗi thiếu, sai điều kiện ON.", en: "Fixes ambiguous field names and missing or wrong ON conditions." }
        ],
        ngonNgu: [
          { vi: "Đọc được một câu truy vấn thành câu tiếng Anh.", en: "Reads a query as an English sentence." },
          { vi: "Dùng đúng join, match, alias, ambiguous.", en: "Uses join, match, alias and ambiguous correctly." }
        ],
        exit: [
          { vi: "Viết điều kiện ON để ghép huyen với tinh.", en: "Write the ON condition that joins huyen with tinh." },
          { vi: "Vì sao Nguyễn Văn Tí không có trong kết quả Nhiệm vụ 1?", en: "Why is Nguyen Van Ti missing from the Task 1 result?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: lấy tên từ bảng khác", en: "Warm-up: names from another table" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nhận ra cần ghép bảng để có tên nhạc sĩ.", en: "Know the objectives; meet the key words; see that tables must be joined to show composer names." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ý kiến nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["bannhac shows only the composer id. How do we see the name?", "bannhac chỉ có mã nhạc sĩ. Làm sao thấy tên?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["Where is the composer name stored?", "Tên nhạc sĩ được lưu ở đâu?"]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["We must look in nhacsi too.", "Phải tìm thêm ở nhacsi."]] },
          ketLuan: { vi: "GV chốt: ghép bảng bằng JOIN qua khoá ngoài.", en: "T concludes: we join tables with JOIN through the foreign key.", noi: [["Today: JOIN.", "Hôm nay: JOIN."]] }
        } },
      { ten: { vi: "Ghép hai bảng: bannhac và nhacsi", en: "Joining two tables: bannhac and nhacsi" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Viết, chạy truy vấn INNER JOIN hai bảng; dùng tên_bảng.tên_trường, bí danh trường, WHERE, ORDER BY.", en: "Write and run a two-table INNER JOIN; use table.field, field aliases, WHERE and ORDER BY." },
        noiDung: { vi: "Nhiệm vụ 1; cú pháp và các bước trong HeidiSQL; chương trình chạy truy vấn; lọc, sắp xếp, câu hỏi bí danh; Đúng/Sai.", en: "Task 1; the syntax and steps in HeidiSQL; the query program; filtering, sorting and the alias question; true/false." },
        sanPham: { vi: "Danh sách 8 bản nhạc kèm tên tác giả; truy vấn các bài của Văn Cao.", en: "The list of 8 songs with composer names; the Van Cao query." },
        toChuc: {
          chuyenGiao: { vi: "GV phân tích Nhiệm vụ 1 (slide 7–8), giao chạy chương trình (slide 9), giao lọc và sắp xếp (slide 10).", en: "T analyses Task 1 (slides 7–8), sets the program (slide 9) and sets filtering and sorting (slide 10).", noi: [["Foreign key equals primary key.", "Khoá ngoài bằng khoá chính."]] },
          thucHien: { vi: "HS gõ truy vấn trong HeidiSQL (F9) và trên trang; thử các biến thể.", en: "Ss type the query in HeidiSQL (F9) and on the page; they try variations.", noi: [["Why does Phan Nhan not appear?", "Vì sao không có Phan Nhân?"]] },
          baoCao: { vi: "Nhóm đọc kết quả; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups read their results; the class plays true/false (slide 11).", noi: [["Read your query in English.", "Đọc câu truy vấn bằng tiếng Anh."]] },
          ketLuan: { vi: "GV chốt cú pháp và thứ tự mệnh đề.", en: "T sums up the syntax and the clause order.", noi: [["SELECT, FROM, JOIN, ON, WHERE, ORDER BY.", "SELECT, FROM, JOIN, ON, WHERE, ORDER BY."]] }
        } },
      { ten: { vi: "Ghép nhiều bảng, luyện tập, vận dụng", en: "Joining many tables, practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Ghép ba đến năm bảng; dùng bí danh bảng; luyện tập với theloai; vận dụng huyen – tinh.", en: "Join three to five tables; use table aliases; practise with theloai; apply it to huyen and tinh." },
        noiDung: { vi: "Nhiệm vụ 2; chương trình tra cứu theo ca sĩ; lỗi thường gặp, LEFT JOIN mở rộng; luyện tập, vận dụng; AI.", en: "Task 2; the search-by-singer program; common errors and LEFT JOIN (extension); practice and application; AI." },
        sanPham: { vi: "Danh sách bản thu âm đủ thông tin; kết quả 4 câu luyện tập và truy vấn huyện.", en: "The full recording list; the results of the 4 practice questions and the district queries." },
        toChuc: {
          chuyenGiao: { vi: "GV hướng dẫn Nhiệm vụ 2 và bí danh bảng (slide 12), giao chạy chương trình (slide 13), nêu lỗi thường gặp (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T guides Task 2 and table aliases (slide 12), sets the program (slide 13), shows common errors (slide 14), sets practice and application (slide 15) and discusses AI (slide 16).", noi: [["Three tables need two JOINs.", "Ba bảng cần hai JOIN."]] },
          thucHien: { vi: "HS tạo bảng theloai, viết các truy vấn luyện tập, truy vấn huyện – tinh.", en: "Ss create theloai and write the practice queries and the district queries.", noi: [["Which key links bannhac to theloai?", "Khoá nào nối bannhac với theloai?"]] },
          baoCao: { vi: "Nhóm trình bày câu truy vấn và kết quả.", en: "Groups present their queries and results.", noi: [["Our query returns one row: Tinh ca.", "Truy vấn của nhóm em cho một dòng: Tình ca."]] },
          ketLuan: { vi: "GV chốt: n bảng cần n − 1 JOIN; lọc theo tên, không cần nhớ mã.", en: "T concludes: n tables need n − 1 JOINs; we can filter by name without remembering ids.", noi: [["Joins let us use names, not numbers.", "Ghép bảng cho phép dùng tên, không phải số."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ ALIAS.", en: "A 6-box game; the ALIAS crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá ALIAS.", en: "Mystery box answers; the keyword ALIAS." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; lưu các truy vấn; chuẩn bị Bài 24.", en: "Key points; saving the queries; preparing for Lesson 24." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 24 (slide 20).", en: "T comments and asks Ss to prepare Lesson 24 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 6. Thực hành tạo và khai thác cơ sở dữ liệu", en: "Topic 6. Practice: creating and using a database" },
      tieu: { vi: "Bài 23. Thực hành truy xuất dữ liệu qua liên kết các bảng", en: "Lesson 23. Practice: retrieving data through linked tables" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Last lesson our results showed only ids.", "Chào cả lớp. Bài trước kết quả chỉ hiện mã."],
        ["Today we show names, by joining tables.", "Hôm nay ta hiện tên, bằng cách ghép các bảng."]
      ],
      lenh: [["Open HeidiSQL and the Query tab.", "Mở HeidiSQL và thẻ Truy vấn."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Truy xuất được dữ liệu từ nhiều bảng có liên kết qua khoá ngoài.", en: "Retrieve data from several tables linked by foreign keys." },
          { vi: "Viết và chạy được SELECT … FROM … INNER JOIN … ON … trong HeidiSQL, kết hợp WHERE, ORDER BY.", en: "Write and run SELECT … FROM … INNER JOIN … ON … in HeidiSQL, with WHERE and ORDER BY." }
        ] }
      ],
      giang: [["JOIN is one of the most useful words in SQL.", "JOIN là một trong những từ hữu ích nhất của SQL."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Khai thác dữ liệu nhiều bảng; kiểm tra kết quả với dữ liệu gốc.", en: "Use data from many tables; check results against the source data." }],
            [{ vi: "AI", en: "AI" }, { vi: "Nhờ AI viết câu JOIN rồi tự kiểm tra điều kiện ghép.", en: "Ask AI to write a JOIN, then check the join condition yourself." }]
          ] } }
      ],
      giang: [["Always check a result against the tables you know.", "Luôn đối chiếu kết quả với các bảng em đã biết."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["join", "/dʒɔɪn/", "ghép, nối (bảng)"],
            ["inner", "/ˈɪnə(r)/", "bên trong"],
            ["match", "/mætʃ/", "khớp, tương ứng"],
            ["alias", "/ˈeɪliəs/", "bí danh"],
            ["ambiguous", "/æmˈbɪɡjuəs/", "mơ hồ, không rõ"],
            ["condition", "/kənˈdɪʃn/", "điều kiện"],
            ["genre", "/ˈʒɒnrə/", "thể loại"],
            ["combine", "/kəmˈbaɪn/", "kết hợp"]
          ] } }
      ],
      tu: [["ambiguous", "/æmˈbɪɡjuəs/", "mơ hồ"], ["alias", "/ˈeɪliəs/", "bí danh"]],
      giang: [["You will see ambiguous in a MySQL error today.", "Hôm nay em sẽ gặp từ ambiguous trong một lỗi của MySQL."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Lấy dữ liệu từ bảng có liên kết thế nào?", en: "How do we get data from linked tables?" },
      khoi: [
        { p: { vi: "Bảng bannhac chỉ lưu idNhacsi. Muốn danh sách bản nhạc kèm **tên** tác giả thì làm thế nào?", en: "bannhac stores only idNhacsi. How do we list the songs with the composer's **name**?" } },
        { ds: [
          { vi: "Viết câu truy vấn có **INNER JOIN … ON …**: ghép bảng có khoá ngoài với bảng được tham chiếu.", en: "Write a query with **INNER JOIN … ON …**: join the table with the foreign key to the table it refers to." },
          { vi: "Điều kiện ghép: khoá ngoài = khoá chính của bảng kia.", en: "Join condition: foreign key = the other table's primary key." },
          { vi: "Một câu truy vấn có thể lấy dữ liệu từ hai, ba bảng hay nhiều hơn.", en: "One query can take data from two, three or more tables." }
        ] }
      ],
      giang: [["Think of the foreign key as a bridge to the other table.", "Hãy coi khoá ngoài là cây cầu sang bảng kia."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["join", "ghép bảng"],
          ["match", "khớp, tương ứng"],
          ["alias", "bí danh"],
          ["ambiguous", "mơ hồ"],
          ["genre", "thể loại"],
          ["combine", "kết hợp"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Ghép hai bảng", en: "Period 1 · 1. Joining two tables" },
      tieu: { vi: "Nhiệm vụ 1: bản nhạc kèm tên tác giả", en: "Task 1: songs with composer names" },
      khoi: [
        { cot: [
          [{ p: { vi: "Lập danh sách: idBannhac, tenBannhac, tenNhacsi. Tên nhạc sĩ ở bảng nhacsi; bannhac.idNhacsi tham chiếu tới nhacsi.idNhacsi.", en: "List idBannhac, tenBannhac and tenNhacsi. The composer name is in nhacsi; bannhac.idNhacsi refers to nhacsi.idNhacsi." } },
          { ds: [
            { vi: "`SELECT <danh sách trường>`", en: "`SELECT <field list>`" },
            { vi: "`FROM <bảng 1> INNER JOIN <bảng 2>`", en: "`FROM <table 1> INNER JOIN <table 2>`" },
            { vi: "`ON <bảng 1>.<khoá ngoài> = <bảng 2>.<khoá chính>;`", en: "`ON <table 1>.<foreign key> = <table 2>.<primary key>;`" }
          ] },
          { p: { vi: "INNER JOIN chỉ lấy các cặp dòng thoả điều kiện; viết gọn là JOIN. Trường có ở cả hai bảng (idNhacsi) phải viết kèm tên bảng.", en: "INNER JOIN keeps only pairs of rows that meet the condition; it can be shortened to JOIN. A field in both tables (idNhacsi) needs the table name." } }],
          [{ hinh: "tin11-bai23/tin11-h23-1.svg", alt: "Các bảng của CSDL mymusic và liên kết qua khoá ngoài", chu: { vi: "Hình 23.1. Các bảng của mymusic và các liên kết (theloai nét đứt: bổ sung cho Luyện tập)", en: "Figure 23.1. The mymusic tables and their links (theloai, dashed, is added for practice)" } }]
        ] }
      ],
      giang: [["Each row of bannhac matches exactly one row of nhacsi with the same composer id.", "Mỗi dòng bannhac khớp đúng một dòng nhacsi có cùng mã nhạc sĩ."]],
      hoiGV: [["Which table is the starting table, and which is joined?", "Bảng nào là bảng xuất phát, bảng nào được ghép vào?", "Xuất phát từ bannhac (có khoá ngoài), ghép nhacsi (bảng được tham chiếu); đổi chỗ vẫn ra cùng kết quả."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Các bước trong HeidiSQL", en: "Period 1 · Steps in HeidiSQL" },
      tieu: { vi: "Soạn và chạy truy vấn liên kết", en: "Writing and running the join query" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Kết nối MySQL, chọn CSDL mymusic.", en: "Connect to MySQL and select mymusic." },
            { vi: "Chọn thẻ **Truy vấn** (Query).", en: "Open the **Query** tab." },
            { vi: "Gõ câu truy vấn:", en: "Type the query:" },
            { vi: "Nhấn ► hoặc **F9**; kết quả hiện bên dưới.", en: "Press ► or **F9**; the result appears below." }
          ] },
          { ds: [
            { vi: "`SELECT bannhac.idBannhac, bannhac.tenBannhac, nhacsi.tenNhacsi`", en: "`SELECT bannhac.idBannhac, bannhac.tenBannhac, nhacsi.tenNhacsi`" },
            { vi: "`FROM bannhac INNER JOIN nhacsi`", en: "`FROM bannhac INNER JOIN nhacsi`" },
            { vi: "`ON bannhac.idNhacsi = nhacsi.idNhacsi;`", en: "`ON bannhac.idNhacsi = nhacsi.idNhacsi;`" }
          ] }],
          [{ hinh: "tin11-bai23/tin11-h23-2.svg", alt: "Soạn và chạy truy vấn liên kết hai bảng trong HeidiSQL", chu: { vi: "Hình 23.2. Thẻ Truy vấn của HeidiSQL (giản lược)", en: "Figure 23.2. HeidiSQL's Query tab (simplified)" } },
          { p: { vi: "Kết quả 8 dòng, ví dụ Tình ca – Hoàng Việt. Nguyễn Văn Tí, Phan Nhân, Phan Huỳnh Điểu chưa có bản nhạc nên không xuất hiện.", en: "8 rows, for example Tinh ca – Hoang Viet. Nguyen Van Ti, Phan Nhan and Phan Huynh Dieu have no songs yet, so they do not appear." } }]
        ] }
      ],
      giang: [["Without ORDER BY, the order of rows is chosen by the DBMS.", "Không có ORDER BY thì thứ tự dòng do hệ QTCSDL quyết định."]],
      lenh: [["Type the query and press F9.", "Gõ câu truy vấn và nhấn F9."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: chạy truy vấn JOIN (Python + SQLite)", en: "Hands-on: running JOIN queries (Python + SQLite)" },
      khoi: [
        { so: [
          { vi: "Có sẵn năm bảng nhacsi, casi, bannhac, banthuam, theloai với dữ liệu như SGK. Gõ một câu SELECT trên một dòng. Lần đầu có thể chờ vài giây.", en: "Five tables nhacsi, casi, bannhac, banthuam and theloai are ready with the textbook data. Type one SELECT on one line. The first run may take a few seconds." },
          { vi: "Thử bỏ tên bảng ở idNhacsi, thử quên ON, thử ghép sai cặp trường và quan sát.", en: "Try removing the table name from idNhacsi, forgetting ON, or joining the wrong pair, and observe." }
        ] },
        { py: "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.executescript(\"\"\"\nCREATE TABLE nhacsi (idNhacsi INTEGER PRIMARY KEY, tenNhacsi VARCHAR(255));\nCREATE TABLE casi (idCasi INTEGER PRIMARY KEY, tenCasi VARCHAR(255));\nCREATE TABLE theloai (idTheloai INTEGER PRIMARY KEY, tenTheloai VARCHAR(255));\nCREATE TABLE bannhac (idBannhac INTEGER PRIMARY KEY, tenBannhac VARCHAR(255), idNhacsi INT, idTheloai INT);\nCREATE TABLE banthuam (idBanthuam INTEGER PRIMARY KEY, idBannhac INT, idCasi INT);\n\"\"\")\nfor ten in [\"Đỗ Nhuận\", \"Văn Cao\", \"Hoàng Việt\", \"Nguyễn Tài Tuệ\", \"Nguyễn Văn Tí\", \"Phan Nhân\", \"Phan Huỳnh Điểu\"]:\n    db.execute(\"INSERT INTO nhacsi (tenNhacsi) VALUES (?)\", (ten,))\nfor ten in [\"Trần Khánh\", \"Lê Dung\", \"Tân Nhàn\", \"Quốc Hương\", \"Doãn Tần\"]:\n    db.execute(\"INSERT INTO casi (tenCasi) VALUES (?)\", (ten,))\ndb.executemany(\"INSERT INTO theloai (tenTheloai) VALUES (?)\", [(\"Nhạc cách mạng\",), (\"Nhạc trữ tình\",)])\ndb.executemany(\"INSERT INTO bannhac (tenBannhac, idNhacsi, idTheloai) VALUES (?, ?, ?)\", [\n    (\"Du kích sông Thao\", 1, 1), (\"Trường ca sông Lô\", 2, 1), (\"Tình ca\", 3, 2), (\"Xa khơi\", 4, 2),\n    (\"Việt Nam quê hương tôi\", 1, 1), (\"Tiến về Hà Nội\", 2, 1), (\"Nhạc rừng\", 3, 1),\n    (\"Tiếng hát giữa rừng Pắc Bó\", 4, 1)])\ndb.executemany(\"INSERT INTO banthuam (idBannhac, idCasi) VALUES (?, ?)\",\n    [(1, 1), (2, 4), (3, 2), (4, 3), (5, 5), (6, 1), (7, 2), (8, 3), (4, 4)])\n\ncau = input(\"Query: \").strip()\nif not cau.upper().startswith(\"SELECT\"):\n    print(\"Only SELECT queries here.\")\nelse:\n    try:\n        cur = db.execute(cau)\n        print(\" | \".join(c[0] for c in cur.description))\n        dong = cur.fetchall()\n        for d in dong[:20]:\n            print(\" | \".join(str(x) for x in d))\n        if len(dong) > 20:\n            print(\"...\")\n        print(len(dong), \"row(s)\")\n    except sqlite3.Error as loi:\n        print(\"ERROR:\", loi)", vao: "SELECT bannhac.idBannhac, bannhac.tenBannhac, nhacsi.tenNhacsi FROM bannhac INNER JOIN nhacsi ON bannhac.idNhacsi = nhacsi.idNhacsi;" },
        { hoi: { cau: { vi: "Bỏ phần ON (chỉ viết `FROM bannhac JOIN nhacsi`), kết quả có bao nhiêu dòng?", en: "Without ON (only `FROM bannhac JOIN nhacsi`), how many rows are returned?" }, chon: [{ vi: "8", en: "8" }, { vi: "15", en: "15" }, { vi: "56", en: "56" }], dung: 2, giai: { vi: "Mỗi dòng bannhac ghép với mọi dòng nhacsi: 8 × 7 = 56, kết quả sai.", en: "Every row of bannhac joins every row of nhacsi: 8 × 7 = 56, a wrong result." } } }
      ],
      giang: [["SQLite says ambiguous column name; MySQL says Column idNhacsi in field list is ambiguous. Same meaning.", "SQLite báo ambiguous column name; MySQL báo Column idNhacsi in field list is ambiguous. Cùng một nghĩa."]],
      lenh: [["Run it, then change one thing at a time.", "Chạy thử, rồi mỗi lần sửa một chỗ."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · Lọc, sắp xếp, bí danh trường", en: "Period 1 · Filtering, sorting, field aliases" },
      tieu: { vi: "WHERE, ORDER BY và AS trong truy vấn liên kết", en: "WHERE, ORDER BY and AS in join queries" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "`SELECT bannhac.tenBannhac, nhacsi.tenNhacsi`", en: "`SELECT bannhac.tenBannhac, nhacsi.tenNhacsi`" },
            { vi: "`FROM bannhac INNER JOIN nhacsi ON bannhac.idNhacsi = nhacsi.idNhacsi`", en: "`FROM bannhac INNER JOIN nhacsi ON bannhac.idNhacsi = nhacsi.idNhacsi`" },
            { vi: "`WHERE nhacsi.tenNhacsi = 'Văn Cao' ORDER BY bannhac.tenBannhac;`", en: "`WHERE nhacsi.tenNhacsi = 'Van Cao' ORDER BY bannhac.tenBannhac;` (with the accent)" },
            { vi: "→ Tiến về Hà Nội; Trường ca sông Lô", en: "→ Tien ve Ha Noi; Truong ca song Lo" }
          ] },
          { p: { vi: "Thứ tự: SELECT → FROM … INNER JOIN … ON … → WHERE → ORDER BY.", en: "Order: SELECT → FROM … INNER JOIN … ON … → WHERE → ORDER BY." } }],
          [{ p: { vi: "**Câu hỏi:** hiện thêm idNhacsi lấy từ cả hai bảng?", en: "**Question:** show idNhacsi from both tables?" } },
          { ds: [
            { vi: "`bannhac.idNhacsi AS idNS_BN, nhacsi.idNhacsi AS idNS_NS`", en: "`bannhac.idNhacsi AS idNS_BN, nhacsi.idNhacsi AS idNS_NS`" },
            { vi: "Ghi rõ tên bảng và đặt bí danh để phân biệt hai cột; ở mọi dòng hai giá trị bằng nhau.", en: "Write the table names and give aliases to tell the two columns apart; on every row the two values are equal." }
          ] }]
        ] }
      ],
      giang: [["We filter by name now, so we do not need to remember that Van Cao is number 2.", "Giờ ta lọc theo tên, không cần nhớ Văn Cao mang mã 2."]],
      hoiGV: [["Why are idNS_BN and idNS_NS always equal?", "Vì sao idNS_BN và idNS_NS luôn bằng nhau?", "Vì đó chính là điều kiện ghép sau ON."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Điều kiện ghép thường là khoá ngoài = khoá chính.", en: "The join condition is usually foreign key = primary key.", dung: true },
          { vi: "WHERE phải viết trước INNER JOIN.", en: "WHERE must come before INNER JOIN.", dung: false, giai: { vi: "WHERE viết sau phần JOIN … ON ….", en: "WHERE comes after JOIN … ON …." } },
          { vi: "INNER JOIN có thể viết gọn là JOIN.", en: "INNER JOIN can be shortened to JOIN.", dung: true },
          { vi: "Phan Nhân có trong kết quả Nhiệm vụ 1.", en: "Phan Nhan appears in the Task 1 result.", dung: false, giai: { vi: "Ông chưa có bản nhạc nào nên INNER JOIN bỏ qua.", en: "He has no songs, so INNER JOIN leaves him out." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Ghép nhiều bảng", en: "Period 2 · 2. Joining many tables" },
      tieu: { vi: "Nhiệm vụ 2: bản thu âm kèm tên bản nhạc và ca sĩ", en: "Task 2: recordings with song and singer names" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "`SELECT bt.idBanthuam, bn.tenBannhac, cs.tenCasi`", en: "`SELECT bt.idBanthuam, bn.tenBannhac, cs.tenCasi`" },
            { vi: "`FROM banthuam AS bt`", en: "`FROM banthuam AS bt`" },
            { vi: "`INNER JOIN bannhac AS bn ON bt.idBannhac = bn.idBannhac`", en: "`INNER JOIN bannhac AS bn ON bt.idBannhac = bn.idBannhac`" },
            { vi: "`INNER JOIN casi AS cs ON bt.idCasi = cs.idCasi;`", en: "`INNER JOIN casi AS cs ON bt.idCasi = cs.idCasi;`" }
          ] },
          { p: { vi: "9 dòng; Xa khơi có hai bản thu âm (4, 9) nên xuất hiện hai lần. Ghép n bảng cần n − 1 JOIN.", en: "9 rows; Xa khoi has two recordings (4 and 9), so it appears twice. Joining n tables needs n − 1 JOINs." } }],
          [{ bang: {
            dau: [{ vi: "Bước", en: "Step" }, { vi: "Việc cần làm", en: "What to do" }],
            hang: [
              ["1", { vi: "Các trường cần lấy nằm ở bảng nào", en: "Which tables hold the fields you need" }],
              ["2", { vi: "Khoá ngoài nào trỏ tới khoá chính nào", en: "Which foreign key points to which primary key" }],
              ["3", { vi: "FROM bảng xuất phát, mỗi bảng thêm là một JOIN … ON …", en: "FROM the starting table, one JOIN … ON … per extra table" }],
              ["4", { vi: "Thêm WHERE, ORDER BY; chạy F9, kiểm tra", en: "Add WHERE and ORDER BY; run with F9 and check" }]
            ] } },
          { p: { vi: "Đã đặt bí danh bt thì phải viết bt.idBanthuam, không viết banthuam.idBanthuam.", en: "Once banthuam has the alias bt, write bt.idBanthuam, not banthuam.idBanthuam." } }]
        ] }
      ],
      giang: [["banthuam has two foreign keys, so it is joined twice: to bannhac and to casi.", "banthuam có hai khoá ngoài nên được ghép hai lần: với bannhac và với casi."]],
      hoiGV: [["Which rows does the query for singer Tan Nhan return?", "Truy vấn cho ca sĩ Tân Nhàn ra những dòng nào?", "Tân Nhàn mã 3: bản thu âm 4 – Xa khơi và 8 – Tiếng hát giữa rừng Pắc Bó."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: tra cứu bản thu âm theo ca sĩ (Python + SQLite)", en: "Hands-on: finding recordings by singer (Python + SQLite)" },
      khoi: [
        { so: [
          { vi: "Gõ tên một ca sĩ có dấu, ví dụ Lê Dung, Quốc Hương. Chương trình ghép năm bảng (4 JOIN) và in thông tin đầy đủ.", en: "Type a singer's name with accents, for example Le Dung or Quoc Huong. The program joins five tables (4 JOINs) and prints the full details." },
          { vi: "Đọc câu truy vấn trong chương trình: đó chính là đáp án câu Luyện tập 1 kèm WHERE.", en: "Read the query in the program: it is the answer to practice question 1 with a WHERE." }
        ] },
        { py: "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.executescript(\"\"\"\nCREATE TABLE nhacsi (idNhacsi INTEGER PRIMARY KEY, tenNhacsi VARCHAR(255));\nCREATE TABLE casi (idCasi INTEGER PRIMARY KEY, tenCasi VARCHAR(255));\nCREATE TABLE theloai (idTheloai INTEGER PRIMARY KEY, tenTheloai VARCHAR(255));\nCREATE TABLE bannhac (idBannhac INTEGER PRIMARY KEY, tenBannhac VARCHAR(255), idNhacsi INT, idTheloai INT);\nCREATE TABLE banthuam (idBanthuam INTEGER PRIMARY KEY, idBannhac INT, idCasi INT);\n\"\"\")\nfor ten in [\"Đỗ Nhuận\", \"Văn Cao\", \"Hoàng Việt\", \"Nguyễn Tài Tuệ\", \"Nguyễn Văn Tí\", \"Phan Nhân\", \"Phan Huỳnh Điểu\"]:\n    db.execute(\"INSERT INTO nhacsi (tenNhacsi) VALUES (?)\", (ten,))\nfor ten in [\"Trần Khánh\", \"Lê Dung\", \"Tân Nhàn\", \"Quốc Hương\", \"Doãn Tần\"]:\n    db.execute(\"INSERT INTO casi (tenCasi) VALUES (?)\", (ten,))\ndb.executemany(\"INSERT INTO theloai (tenTheloai) VALUES (?)\", [(\"Nhạc cách mạng\",), (\"Nhạc trữ tình\",)])\ndb.executemany(\"INSERT INTO bannhac (tenBannhac, idNhacsi, idTheloai) VALUES (?, ?, ?)\", [\n    (\"Du kích sông Thao\", 1, 1), (\"Trường ca sông Lô\", 2, 1), (\"Tình ca\", 3, 2), (\"Xa khơi\", 4, 2),\n    (\"Việt Nam quê hương tôi\", 1, 1), (\"Tiến về Hà Nội\", 2, 1), (\"Nhạc rừng\", 3, 1),\n    (\"Tiếng hát giữa rừng Pắc Bó\", 4, 1)])\ndb.executemany(\"INSERT INTO banthuam (idBannhac, idCasi) VALUES (?, ?)\",\n    [(1, 1), (2, 4), (3, 2), (4, 3), (5, 5), (6, 1), (7, 2), (8, 3), (4, 4)])\n\ncau = \"\"\"SELECT bt.idBanthuam, bn.tenBannhac, tl.tenTheloai, ns.tenNhacsi\nFROM banthuam bt\nINNER JOIN bannhac bn ON bt.idBannhac = bn.idBannhac\nINNER JOIN nhacsi ns ON bn.idNhacsi = ns.idNhacsi\nINNER JOIN casi cs ON bt.idCasi = cs.idCasi\nINNER JOIN theloai tl ON bn.idTheloai = tl.idTheloai\nWHERE cs.tenCasi = ?\nORDER BY bt.idBanthuam\"\"\"\nca_si = input(\"Singer: \").strip()\ndong = db.execute(cau, (ca_si,)).fetchall()\nif not dong:\n    print(\"No recordings for this singer. Check the spelling and the accents.\")\nelse:\n    for ma, bai, loai, tacgia in dong:\n        print(ma, \"-\", bai, \"-\", loai, \"- composer:\", tacgia)\n    print(len(dong), \"recording(s)\")", vao: "Lê Dung" },
        { hoi: { cau: { vi: "Gõ Quốc Hương, kết quả có những bản nhạc nào?", en: "Type Quoc Huong. Which songs are listed?" }, chon: [{ vi: "Chỉ Xa khơi", en: "Only Xa khoi" }, { vi: "Trường ca sông Lô và Xa khơi", en: "Truong ca song Lo and Xa khoi" }, { vi: "Tình ca và Nhạc rừng", en: "Tinh ca and Nhac rung" }], dung: 1, giai: { vi: "Bản thu âm 2 (Trường ca sông Lô) và 9 (Xa khơi).", en: "Recordings 2 (Truong ca song Lo) and 9 (Xa khoi)." } } }
      ],
      giang: [["We still join nhacsi to show the composer, even though we filter by singer.", "Vẫn phải ghép nhacsi để hiện tác giả, dù ta lọc theo ca sĩ."]],
      lenh: [["Try each singer, then try a name without accents.", "Thử từng ca sĩ, rồi thử một tên không dấu."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Lỗi thường gặp · Mở rộng", en: "Period 2 · Common errors · Extension" },
      tieu: { vi: "Lỗi thường gặp và LEFT JOIN", en: "Common errors and LEFT JOIN" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lỗi", en: "Error" }, { vi: "Hậu quả / cách sửa", en: "Result / fix" }],
          hang: [
            [{ vi: "SELECT idNhacsi … khi hai bảng đều có idNhacsi", en: "SELECT idNhacsi … when both tables have idNhacsi" }, { vi: "Lỗi ambiguous; viết bannhac.idNhacsi", en: "An ambiguous error; write bannhac.idNhacsi" }],
            [{ vi: "Quên ON", en: "Forgetting ON" }, { vi: "Ghép mọi dòng với mọi dòng (56 dòng), sai", en: "Every row joins every row (56 rows), wrong" }],
            [{ vi: "ON bannhac.idBannhac = nhacsi.idNhacsi", en: "ON bannhac.idBannhac = nhacsi.idNhacsi" }, { vi: "Vẫn chạy nhưng tên tác giả sai; ghép khoá ngoài = khoá chính", en: "It runs but gives wrong composers; join foreign key = primary key" }]
          ] } },
        { p: { vi: "**Mở rộng (SGK không yêu cầu):** `FROM nhacsi LEFT JOIN bannhac ON …` giữ mọi nhạc sĩ; ai chưa có bản nhạc thì tenBannhac là NULL (11 dòng).", en: "**Extension (not required by the textbook):** `FROM nhacsi LEFT JOIN bannhac ON …` keeps every composer; those with no songs get NULL for tenBannhac (11 rows)." } }
      ],
      giang: [["The worst errors are the ones that still run. Always check the result.", "Lỗi tệ nhất là lỗi vẫn chạy được. Luôn kiểm tra kết quả."]],
      hoiGV: [["How do we list only the composers who have no songs?", "Làm sao liệt kê riêng các nhạc sĩ chưa có bản nhạc?", "LEFT JOIN rồi thêm WHERE bannhac.idBannhac IS NULL."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Bốn câu luyện tập và bảng huyện – tỉnh", en: "Four practice questions and the district–province tables" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Chuẩn bị:** tạo theloai (Nhạc cách mạng, Nhạc trữ tình), thêm khoá ngoài idTheloai vào bannhac; Tình ca, Xa khơi là Nhạc trữ tình (ví dụ).", en: "**Preparation:** create theloai (revolutionary, lyrical) and add the foreign key idTheloai to bannhac; Tinh ca and Xa khoi are lyrical (an example)." } },
          { so: [
            { vi: "Mọi bản thu âm: idBanthuam, tenBannhac, tenTheloai, tenNhacsi, tenCasi (4 JOIN).", en: "All recordings: idBanthuam, tenBannhac, tenTheloai, tenNhacsi, tenCasi (4 JOINs)." },
            { vi: "Như câu 1, của nhạc sĩ Văn Cao → 2 và 6.", en: "As question 1, by Van Cao → 2 and 6." },
            { vi: "Do ca sĩ Lê Dung thể hiện, kèm tên tác giả (AS tenTacgia) → 3 và 7.", en: "Sung by Le Dung, with the composer (AS tenTacgia) → 3 and 7." },
            { vi: "Như câu 3, chỉ Nhạc trữ tình (AND) → 3 – Tình ca.", en: "As question 3, lyrical only (AND) → 3 – Tinh ca." }
          ] }],
          [{ p: { vi: "**Vận dụng:** CSDL mylist, bảng huyen(idHuyen, tenHuyen, idTinh) và tinh.", en: "**Application:** database mylist, tables huyen(idHuyen, tenHuyen, idTinh) and tinh." } },
          { ds: [
            { vi: "`SELECT huyen.idHuyen, huyen.tenHuyen, tinh.tenTinh FROM huyen INNER JOIN tinh ON huyen.idTinh = tinh.idTinh ORDER BY tinh.tenTinh, huyen.tenHuyen;`", en: "`SELECT huyen.idHuyen, huyen.tenHuyen, tinh.tenTinh FROM huyen INNER JOIN tinh ON huyen.idTinh = tinh.idTinh ORDER BY tinh.tenTinh, huyen.tenHuyen;`" },
            { vi: "Lọc `WHERE tinh.tenTinh = 'Hà Nội'` → Ba Đình, Hoàn Kiếm: không cần nhớ mã tỉnh.", en: "Filter `WHERE tinh.tenTinh = 'Ha Noi'` (with the accent) → Ba Dinh, Hoan Kiem: no need to remember the id." },
            { vi: "Dữ liệu trước 01/7/2025; nay không còn cấp huyện.", en: "Data from before 1 July 2025; districts no longer exist." }
          ] }]
        ] }
      ],
      giang: [["Question 2 still joins nhacsi, even though tenNhacsi is not shown. Why?", "Câu 2 vẫn ghép nhacsi dù không hiện tenNhacsi. Vì sao?"]],
      hoiGV: [["Why must question 2 join nhacsi?", "Vì sao câu 2 phải ghép nhacsi?", "Vì điều kiện lọc dùng tên nhạc sĩ, mà tên nằm ở bảng nhacsi."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Nhờ AI viết câu JOIN", en: "Asking AI to write a JOIN" },
      khoi: [
        { ds: [
          { vi: "Mô tả cấu trúc bảng (tên bảng, khoá chính, khoá ngoài) rồi nhờ AI viết truy vấn.", en: "Describe the tables (names, primary keys, foreign keys), then ask AI to write the query." },
          { vi: "Kiểm tra từng điều kiện ON và chạy thử trên dữ liệu đã biết kết quả.", en: "Check every ON condition and test on data whose result you already know." }
        ] },
        { hoi: { cau: { vi: "AI viết `ON banthuam.idBanthuam = bannhac.idBannhac`. Em nhận xét gì?", en: "AI writes `ON banthuam.idBanthuam = bannhac.idBannhac`. What do you think?" }, chon: [{ vi: "Đúng, vì cùng là mã", en: "Correct, both are ids" }, { vi: "Sai cặp: phải là banthuam.idBannhac = bannhac.idBannhac", en: "Wrong pair: it must be banthuam.idBannhac = bannhac.idBannhac" }, { vi: "Không quan trọng", en: "It does not matter" }], dung: 1, giai: { vi: "Câu lệnh vẫn chạy nhưng ra kết quả sai; điều kiện đúng là khoá ngoài = khoá chính.", en: "It still runs but gives a wrong result; the right condition is foreign key = primary key." } } }
      ],
      giang: [["AI can write SQL fast, but you are the one who knows the data.", "AI viết SQL nhanh, nhưng em mới là người hiểu dữ liệu."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Sau từ khoá ON ta viết gì?", en: "What do we write after ON?" }, dap: { vi: "Điều kiện ghép: khoá ngoài = khoá chính được tham chiếu.", en: "The join condition: foreign key = the primary key it refers to." } },
          { cau: { vi: "Ghép năm bảng cần mấy JOIN?", en: "How many JOINs join five tables?" }, chon: [{ vi: "3", en: "3" }, { vi: "4", en: "4" }, { vi: "5", en: "5" }], dung: 1, dap: { vi: "4.", en: "4." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Lỗi Column 'idNhacsi' in field list is ambiguous sửa thế nào?", en: "How do you fix the error Column 'idNhacsi' in field list is ambiguous?" }, dap: { vi: "Viết kèm tên bảng: bannhac.idNhacsi hoặc nhacsi.idNhacsi.", en: "Add the table name: bannhac.idNhacsi or nhacsi.idNhacsi." } },
          { cau: { vi: "Vì sao Xa khơi xuất hiện hai lần ở Nhiệm vụ 2?", en: "Why does Xa khoi appear twice in Task 2?" }, dap: { vi: "Có hai bản thu âm (4 và 9) của hai ca sĩ.", en: "It has two recordings (4 and 9) by two singers." } },
          { cau: { vi: "Thứ tự các mệnh đề của truy vấn liên kết?", en: "What is the clause order of a join query?" }, dap: { vi: "SELECT → FROM … JOIN … ON … → WHERE → ORDER BY.", en: "SELECT → FROM … JOIN … ON … → WHERE → ORDER BY." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "ALIAS", hang: [
          { dap: "AS", vt: 0, goiY: { vi: "Từ khoá đặt bí danh cho trường hay bảng.", en: "The keyword that gives a field or table an alias." } },
          { dap: "LEFT", vt: 0, goiY: { vi: "… JOIN giữ mọi dòng của bảng bên trái (mở rộng).", en: "… JOIN keeps every row of the left table (extension)." } },
          { dap: "INNER", vt: 0, goiY: { vi: "… JOIN chỉ lấy các cặp dòng khớp nhau.", en: "… JOIN keeps only matching pairs of rows." } },
          { dap: "AMBIGUOUS", vt: 0, goiY: { vi: "Tên trường có ở hai bảng mà không ghi tên bảng thì bị lỗi …", en: "A field name in two tables without the table name is …" } },
          { dap: "SELECT", vt: 0, goiY: { vi: "Từ khoá mở đầu câu truy vấn.", en: "The keyword that starts a query." } }
        ], loiKet: { vi: "ALIAS – bí danh giúp câu truy vấn nhiều bảng ngắn gọn, dễ đọc.", en: "ALIAS – aliases make multi-table queries short and easy to read." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Dữ liệu ở các bảng có liên kết được truy xuất bằng INNER JOIN … ON …; sau ON là khoá ngoài = khoá chính của bảng được tham chiếu.", en: "Data in linked tables is retrieved with INNER JOIN … ON …; after ON comes foreign key = the referenced table's primary key." },
          { vi: "Ghép n bảng cần n − 1 JOIN; sau JOIN vẫn dùng WHERE, ORDER BY.", en: "n tables need n − 1 JOINs; WHERE and ORDER BY still follow the JOIN." },
          { vi: "Trường trùng tên phải viết tên_bảng.tên_trường; bí danh làm câu lệnh gọn, kết quả dễ đọc.", en: "A shared field name needs table.field; aliases make statements short and results easy to read." }
        ] },
        { so: [
          { vi: "Lưu các câu truy vấn đã viết (File → Lưu trong HeidiSQL).", en: "Save the queries you wrote (File → Save in HeidiSQL)." },
          { vi: "Hoàn thành Worksheet 23.", en: "Finish Worksheet 23." },
          { vi: "Chuẩn bị Bài 24. Thực hành sao lưu dữ liệu.", en: "Prepare for Lesson 24. Practice: backing up data." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 24. Thực hành sao lưu dữ liệu.", en: "See you in Lesson 24. Practice: backing up data." } }],
      giang: [["Thank you, everyone. Next time we learn to back up mymusic.", "Cảm ơn cả lớp. Lần sau ta học sao lưu mymusic."]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Which table holds the composer's name?", "Tên nhạc sĩ nằm trong bảng nào?", "nhacsi."]]}, "7": {"g": [["After ON we write: foreign key equals primary key.", "Sau ON ta viết: khoá ngoài bằng khoá chính."]], "t": [["join", "/dʒɔɪn/", "nối"]]}, "8": {"l": [["Press F9 to run the query.", "Nhấn F9 để chạy truy vấn."]]}, "9": {"q": [["What happens if we forget ON?", "Quên ON thì sao?", "Every row is paired with every row (ghép mọi hàng với mọi hàng)."]]}, "10": {"t": [["alias", "/ˈeɪliəs/", "bí danh, tên tạm"]], "l": [["Give each table a short alias.", "Đặt cho mỗi bảng một tên tạm ngắn."]]}, "11": {"l": [["Write T or F on your mini whiteboard.", "Viết T hoặc F lên bảng con."]]}, "12": {"q": [["How many JOINs do we need for three tables?", "Ba bảng cần mấy JOIN?", "Two (n − 1)."]]}, "14": {"g": [["If a field name is in two tables, write the table name before it.", "Nếu tên trường có ở hai bảng, viết tên bảng phía trước."]], "t": [["ambiguous", "/æmˈbɪɡjuəs/", "mơ hồ, không rõ"]]}, "15": {"l": [["Do question 1 first, then add WHERE for question 2.", "Làm câu 1 trước, rồi thêm WHERE cho câu 2."]]}, "16": {"m": "Cho HS chỉ ra chỗ sai trong câu ON của AI và sửa lại bằng tiếng Anh."}, "19": {"l": [["Save your queries in a file.", "Lưu các câu truy vấn vào tệp."]], "m": "Gọi 2–3 HS đọc to một câu JOIN và giải thích bằng tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
