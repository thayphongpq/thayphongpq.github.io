/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 21. Thực hành cập nhật và truy xuất dữ liệu các bảng · 2 tiết (90 phút) · Chủ đề 6
   Nguồn: SGK Tin học 11 KNTT, Chủ đề 6 và dữ liệu theo bài giảng của thầy (qua trang tóm tắt tin-hoc/tin11-bai21.html). Chưa đối chiếu với tệp PowerPoint Bài 21 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: tên mục HeidiSQL (Dữ liệu, Chèn hàng, Xoá hàng, Quick Filter, Truy vấn) theo phiên bản ở phòng máy; slide 3 chưa ghi mã năng lực số và AI theo PPCT;
   slide 16 (AI) là mở rộng; danh sách tỉnh ở slide 15 có trước đợt sắp xếp năm 2025 (đã ghi chú). Hai chương trình Python chạy SQLite trong trang (thứ tự sắp xếp chữ có dấu khác MySQL, đã ghi chú ở slide 13).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai21/. */
window.BAI_GIANG = {
  ma: "tin11-bai21",
  tieuDe: { vi: "Bài 21. Thực hành cập nhật và truy xuất dữ liệu các bảng", en: "Lesson 21. Practice: updating and retrieving table data" },
  tomTat: "../tin-hoc/tin11-bai21.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Phòng máy có MySQL, HeidiSQL và CSDL mymusic (Bài 19, 20); ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy SQL ngay trên trang).", en: "A computer lab with MySQL, HeidiSQL and mymusic (Lessons 19–20); TV (or projector); this bilingual slideshow (SQL runs on the page)." },
        { vi: "Phiếu từ vựng và Worksheet 21 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 21 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn Bài 14 (SQL: SELECT, WHERE, ORDER BY).", en: "Review Lesson 14 (SQL: SELECT, WHERE, ORDER BY)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, câu lệnh SQL (vốn là tiếng Anh) và một phần Worksheet 21. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và đọc nghĩa các từ khoá SQL. Lớp khá: Mức 3 – HS đọc câu truy vấn thành câu tiếng Anh tự nhiên. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, SQL statements (which are English) and part of Worksheet 21. New classes: Level 1 – only the word list and the meaning of SQL keywords. Stronger classes: Level 3 – Ss read queries as natural English sentences. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 21 và cú pháp SQL; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "insert", am: "/ɪnˈsɜːt/", nghia: "chèn, thêm", cau: "Right-click and choose Insert row." },
        { tu: "update", am: "/ʌpˈdeɪt/", nghia: "cập nhật, sửa", cau: "UPDATE changes data that is already in the table." },
        { tu: "retrieve", am: "/rɪˈtriːv/", nghia: "truy xuất, lấy ra", cau: "SELECT retrieves rows from a table." },
        { tu: "query", am: "/ˈkwɪəri/", nghia: "câu truy vấn", cau: "Type the query on the Query tab and press F9." },
        { tu: "filter", am: "/ˈfɪltə/", nghia: "lọc", cau: "Quick Filter shows only the matching rows." },
        { tu: "ascending", am: "/əˈsendɪŋ/", nghia: "tăng dần", cau: "ASC means ascending order." },
        { tu: "descending", am: "/dɪˈsendɪŋ/", nghia: "giảm dần", cau: "ORDER BY idNhacsi DESC shows 7, 6, 5…" },
        { tu: "pattern", am: "/ˈpætn/", nghia: "mẫu", cau: "LIKE 'P%' is a pattern: names starting with P." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Đọc câu truy vấn", en: "Reading a query" }, mau: ["Select the names from nhacsi where the id is greater than 5.", "Order the result by name in descending order."] },
          { chucNang: { vi: "Mô tả thao tác cập nhật", en: "Describing updates" }, mau: ["I inserted a new row for Phan Nhan.", "Double-click the cell to edit it."] },
          { chucNang: { vi: "Giải thích kết quả", en: "Explaining results" }, mau: ["Phan Huynh Dieu comes first because H comes before N.", "No rows match because neither name starts with P."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc câu SQL thành lời, đọc kết quả hai chương trình và giải thích vì sao có (hoặc không có) dòng thoả mãn.", en: "Ss use English when they read SQL aloud, read the output of the two programs and explain why rows do or do not match." }
      },
      c4: {
        content: { vi: "Thêm, sửa, xoá trên thẻ Dữ liệu; sắp xếp, Quick Filter; câu truy vấn SELECT … FROM … WHERE … ORDER BY; LIKE, IN, AND, OR.", en: "Insert, edit and delete on the Data tab; sorting and Quick Filter; SELECT … FROM … WHERE … ORDER BY; LIKE, IN, AND, OR." },
        communication: { vi: "Dùng mẫu câu ở mục b để đọc truy vấn, mô tả thao tác và giải thích kết quả.", en: "Use the frames in b) to read queries, describe updates and explain results." },
        cognition: { vi: "Viết điều kiện lọc từ yêu cầu bằng lời; dự đoán kết quả truy vấn; phát hiện lỗi cú pháp.", en: "Turn a spoken request into a condition; predict query results; spot syntax errors." },
        culture: { vi: "Tên nhạc sĩ, ca sĩ Việt Nam; cập nhật dữ liệu tỉnh theo thực tế 2025.", en: "Vietnamese composers and singers; updating province data to match 2025." }
      },
      phieu: {
        tomTat: [
          "On the Data tab of HeidiSQL, Insert row adds a row, double-clicking a cell edits it and Delete row removes the selected rows.",
          "Clicking a field name in the header sorts the rows; Quick Filter shows only the rows that match a condition.",
          "A query has the form SELECT fields FROM table WHERE condition ORDER BY field ASC or DESC; run it on the Query tab with F9.",
          "In LIKE, % stands for any run of characters and _ for exactly one character; text in SQL goes between straight single quotes."
        ],
        viDu: {
          de: "Write a query for the names of composers with ids 2 to 4, largest id first.",
          buoc: [
            "Step 1 – Fields and table: SELECT tenNhacsi FROM nhacsi.",
            "Step 2 – Condition: WHERE idNhacsi >= 2 AND idNhacsi <= 4.",
            "Step 3 – Order: ORDER BY idNhacsi DESC. Result: Nguyen Tai Tue, Hoang Viet, Van Cao."
          ]
        },
        cau: [
          { loai: "chon", de: "Which condition finds names that contain Van?", chon: ["tenNhacsi = 'Van'", "tenNhacsi LIKE 'Van'", "tenNhacsi LIKE '%Van%'", "tenNhacsi IN ('Van')"], dung: 2, dap: "C. LIKE '%Van%'." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["retrieve", "truy xuất"], ["filter", "lọc"], ["descending", "giảm dần"], ["pattern", "mẫu"]], dap: "1 – truy xuất; 2 – lọc; 3 – giảm dần; 4 – mẫu." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "ASC is the default order.", dung: true }, { en: "WHERE name = 'P%' finds names starting with P.", dung: false }, { en: "After deleting id 5, a new auto-increment row gets id 5 again.", dung: false }, { en: "Ctrl+Z brings back deleted rows.", dung: false }], dap: "T – F – F – F." },
          { loai: "tinh", de: "The table nhacsi has ids 1 to 7. How many rows does WHERE idNhacsi > 5 OR idNhacsi = 1 return?", dap: "3 rows: ids 1, 6 and 7." },
          { loai: "giaiThich", de: "Explain in English why WHERE tenNhacsi LIKE 'P%' AND (idNhacsi = 1 OR idNhacsi = 2) returns no rows.", dap: "The composers with ids 1 and 2 are Do Nhuan and Van Cao, and neither name starts with P, so no row meets both conditions." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 21; dữ liệu ví dụ theo bài giảng trên lớp."
      },
      danhGia: {
        vatLi: [
          { vi: "Thêm, sửa, xoá được dữ liệu bảng nhacsi, casi trên thẻ Dữ liệu.", en: "Inserts, edits and deletes data in nhacsi and casi on the Data tab." },
          { vi: "Sắp xếp và lọc được dữ liệu trên giao diện.", en: "Sorts and filters data in the interface." },
          { vi: "Viết và chạy đúng câu truy vấn SELECT có WHERE, ORDER BY.", en: "Writes and runs correct SELECT queries with WHERE and ORDER BY." }
        ],
        ngonNgu: [
          { vi: "Đọc được câu truy vấn thành câu tiếng Anh.", en: "Reads a query as an English sentence." },
          { vi: "Dùng đúng query, filter, ascending, descending.", en: "Uses query, filter, ascending and descending correctly." }
        ],
        exit: [
          { vi: "Viết câu truy vấn lấy các ca sĩ có tên bắt đầu bằng T, sắp xếp theo tên.", en: "Write a query for singers whose names start with T, ordered by name." },
          { vi: "Vì sao không dùng dấu = với mẫu 'P%'?", en: "Why can't we use = with the pattern 'P%'?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: cập nhật và truy xuất", en: "Warm-up: updating and retrieving" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; phân biệt cập nhật và truy xuất.", en: "Know the objectives; meet the key words; tell updating from retrieving." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ý kiến nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["How does HeidiSQL help us add and find data?", "HeidiSQL giúp ta thêm và tìm dữ liệu thế nào?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["Is sorting updating or retrieving?", "Sắp xếp là cập nhật hay truy xuất?"]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["Updating changes the data; retrieving only reads it.", "Cập nhật làm đổi dữ liệu; truy xuất chỉ đọc."]] },
          ketLuan: { vi: "GV chốt: thẻ Dữ liệu và thẻ Truy vấn.", en: "T concludes: the Data tab and the Query tab.", noi: [["Two tabs, two jobs.", "Hai thẻ, hai việc."]] }
        } },
      { ten: { vi: "Cập nhật và truy xuất trên thẻ Dữ liệu", en: "Updating and retrieving on the Data tab" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Thêm, sửa, xoá dữ liệu; sắp xếp, lọc bằng Quick Filter.", en: "Insert, edit and delete data; sort and filter with Quick Filter." },
        noiDung: { vi: "Nhiệm vụ 1: thêm, sửa, xoá; chương trình chạy INSERT, UPDATE, DELETE; Nhiệm vụ 2: xem, sắp xếp, lọc; Đúng/Sai.", en: "Task 1: insert, edit, delete; the INSERT/UPDATE/DELETE program; Task 2: view, sort, filter; true/false." },
        sanPham: { vi: "Bảng nhacsi có 4 nhạc sĩ; kết quả sắp xếp, lọc.", en: "nhacsi with 4 composers; sorted and filtered results." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu thêm, sửa, xoá (slide 7–8), giao chạy chương trình (slide 9), làm mẫu sắp xếp, lọc (slide 10).", en: "T demonstrates insert, edit and delete (slides 7–8), sets the program (slide 9) and demonstrates sorting and filtering (slide 10).", noi: [["Leave idNhacsi empty; it counts by itself.", "Để trống idNhacsi; nó tự đếm."]] },
          thucHien: { vi: "HS nhập 4 nhạc sĩ; thử dòng nháp; chạy chương trình; sắp xếp, lọc.", en: "Ss enter 4 composers; try a draft row; run the program; sort and filter.", noi: [["Insert a test row, then delete it.", "Chèn một dòng nháp rồi xoá."]] },
          baoCao: { vi: "HS báo mã của dòng mới sau khi xoá dòng nháp; chơi Đúng/Sai (slide 11).", en: "Ss report the id of the new row after deleting the draft; they play true/false (slide 11).", noi: [["What id did the new row get?", "Dòng mới nhận mã mấy?"]] },
          ketLuan: { vi: "GV chốt: mã tự tăng không dùng lại số đã xoá; kiểm tra dòng đang chọn trước khi xoá.", en: "T concludes: auto-increment never reuses deleted ids; check the selected rows before deleting.", noi: [["Deleted data does not come back.", "Dữ liệu đã xoá không lấy lại được."]] }
        } },
      { ten: { vi: "Truy xuất bằng câu truy vấn SQL", en: "Retrieving with SQL queries" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Viết, chạy câu truy vấn SELECT … WHERE … ORDER BY; vận dụng cho bảng casi, tinh.", en: "Write and run SELECT … WHERE … ORDER BY; apply it to casi and tinh." },
        noiDung: { vi: "Nhiệm vụ 3 và cấu trúc câu truy vấn; chương trình chạy SELECT; ví dụ và lỗi thường gặp; luyện tập, vận dụng; AI.", en: "Task 3 and the query structure; the SELECT program; examples and common errors; practice and application; AI." },
        sanPham: { vi: "Kết quả các câu truy vấn; bảng casi, tinh có dữ liệu.", en: "Query results; casi and tinh with data." },
        toChuc: {
          chuyenGiao: { vi: "GV hướng dẫn Nhiệm vụ 3 (slide 12), giao chạy chương trình (slide 13), phân tích ví dụ, lỗi (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T guides Task 3 (slide 12), sets the program (slide 13), works through examples and errors (slide 14), sets practice and application (slide 15) and discusses AI (slide 16).", noi: [["Predict the result before you press F9.", "Dự đoán kết quả trước khi nhấn F9."]] },
          thucHien: { vi: "HS viết, chạy truy vấn trên trang và trên HeidiSQL; nhập dữ liệu casi, tinh.", en: "Ss write and run queries on the page and in HeidiSQL; they enter data into casi and tinh.", noi: [["Try LIKE '%Van%'.", "Thử LIKE '%Van%'."]] },
          baoCao: { vi: "HS đọc câu truy vấn thành lời tiếng Anh và kết quả.", en: "Ss read their queries aloud in English with the results.", noi: [["Select the names from casi where…", "Chọn tên từ casi với điều kiện…"]] },
          ketLuan: { vi: "GV chốt cấu trúc câu truy vấn; LIKE cho mẫu, dấu nháy đơn thẳng.", en: "T sums up the query structure; LIKE for patterns, straight single quotes.", noi: [["LIKE for patterns, not equals.", "Mẫu thì dùng LIKE, không dùng dấu bằng."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ QUERY.", en: "A 6-box game; the QUERY crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá QUERY.", en: "Mystery box answers; the keyword QUERY." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; cập nhật bảng tinh theo thực tế; chuẩn bị Bài 22.", en: "Key points; update tinh to match today; preparing for Lesson 22." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 22 (slide 20).", en: "T comments and asks Ss to prepare Lesson 22 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 6. Thực hành tạo và khai thác cơ sở dữ liệu", en: "Topic 6. Practice: creating and using a database" },
      tieu: { vi: "Bài 21. Thực hành cập nhật và truy xuất dữ liệu các bảng", en: "Lesson 21. Practice: updating and retrieving table data" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Our tables are ready but empty.", "Chào cả lớp. Các bảng đã sẵn sàng nhưng còn trống."],
        ["Today we fill them, then ask questions with SQL.", "Hôm nay ta nhập dữ liệu, rồi đặt câu hỏi bằng SQL."]
      ],
      lenh: [["Start HeidiSQL and open mymusic.", "Khởi động HeidiSQL và mở mymusic."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Cập nhật dữ liệu một bảng: thêm, sửa, xoá.", en: "Update a table: insert, edit, delete." },
          { vi: "Truy xuất dữ liệu: xem, sắp xếp, tìm kiếm (lọc) trên HeidiSQL.", en: "Retrieve data: view, sort and search (filter) in HeidiSQL." },
          { vi: "Viết và chạy câu truy vấn SELECT … FROM … WHERE … ORDER BY đơn giản.", en: "Write and run simple SELECT … FROM … WHERE … ORDER BY queries." }
        ] }
      ],
      giang: [["Updating changes data; retrieving reads it.", "Cập nhật làm đổi dữ liệu; truy xuất là đọc dữ liệu."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Nhập, sửa, xoá dữ liệu cẩn thận; lọc, tìm thông tin bằng truy vấn.", en: "Enter, edit and delete data carefully; filter and find information with queries." }],
            [{ vi: "AI", en: "AI" }, { vi: "Nhờ AI chuyển câu hỏi bằng lời thành SQL, rồi chạy thử để kiểm tra.", en: "Ask AI to turn a spoken question into SQL, then run it to check." }]
          ] } }
      ],
      giang: [["SQL is almost English: select, from, where, order by.", "SQL gần như tiếng Anh: select, from, where, order by."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["insert", "/ɪnˈsɜːt/", "chèn, thêm"],
            ["update", "/ʌpˈdeɪt/", "cập nhật, sửa"],
            ["retrieve", "/rɪˈtriːv/", "truy xuất"],
            ["query", "/ˈkwɪəri/", "câu truy vấn"],
            ["filter", "/ˈfɪltə/", "lọc"],
            ["ascending", "/əˈsendɪŋ/", "tăng dần"],
            ["descending", "/dɪˈsendɪŋ/", "giảm dần"],
            ["pattern", "/ˈpætn/", "mẫu"]
          ] } }
      ],
      tu: [["retrieve", "/rɪˈtriːv/", "truy xuất"], ["query", "/ˈkwɪəri/", "câu truy vấn"]],
      giang: [["Ascending goes up, descending goes down.", "Ascending là đi lên, descending là đi xuống."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Cập nhật hay truy xuất?", en: "Updating or retrieving?" },
      khoi: [
        { p: { vi: "Cập nhật và truy xuất là hai công việc chính với một CSDL. Với bảng nhacsi, HeidiSQL hỗ trợ hai việc này thế nào?", en: "Updating and retrieving are the two main jobs with a database. How does HeidiSQL help with them for the table nhacsi?" } },
        { bang: {
          dau: [{ vi: "Việc", en: "Job" }, { vi: "Cập nhật hay truy xuất?", en: "Updating or retrieving?" }],
          hang: [
            [{ vi: "Thêm nhạc sĩ Phan Nhân", en: "Add the composer Phan Nhan" }, { vi: "Cập nhật", en: "Updating" }],
            [{ vi: "Xem nhạc sĩ có tên chứa “Văn”", en: "See composers whose names contain Van" }, { vi: "Truy xuất", en: "Retrieving" }],
            [{ vi: "Sửa tên viết sai", en: "Fix a misspelt name" }, { vi: "Cập nhật", en: "Updating" }],
            [{ vi: "Sắp xếp theo tên", en: "Sort by name" }, { vi: "Truy xuất", en: "Retrieving" }]
          ] } }
      ],
      giang: [["The Data tab does both; the Query tab lets us ask exact questions.", "Thẻ Dữ liệu làm cả hai; thẻ Truy vấn cho ta hỏi chính xác."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["insert", "chèn, thêm"],
          ["retrieve", "truy xuất"],
          ["query", "câu truy vấn"],
          ["filter", "lọc"],
          ["descending", "giảm dần"],
          ["pattern", "mẫu"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Cập nhật · Thêm dữ liệu", en: "Period 1 · 1. Updating · Inserting" },
      tieu: { vi: "Thêm dữ liệu vào bảng nhacsi", en: "Inserting data into nhacsi" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Chọn bảng nhacsi ở khung trái, vào thẻ **Dữ liệu** (Data).", en: "Select nhacsi on the left and open the **Data** tab." },
            { vi: "Chuột phải lên vùng dữ liệu → **Chèn hàng** (Insert row), hoặc phím Insert.", en: "Right-click the data area → **Insert row**, or press Insert." },
            { vi: "Nháy đúp từng ô để nhập; để trống idNhacsi (tự tăng).", en: "Double-click each cell to type; leave idNhacsi empty (auto-increment)." },
            { vi: "Chuyển sang hàng khác hoặc nhấn Enter để ghi.", en: "Move to another row or press Enter to save the row." }
          ] },
          { bang: { dau: ["idNhacsi", "tenNhacsi"], hang: [["1", "Đỗ Nhuận"], ["2", "Văn Cao"], ["3", "Hoàng Việt"], ["4", "Nguyễn Tài Tuệ"]] } }],
          [{ hinh: "tin11-bai21/tin11-h21-1.svg", alt: "Thẻ Dữ liệu của bảng nhacsi và bảng chọn chuột phải", chu: { vi: "Minh hoạ: thẻ Dữ liệu (sơ đồ giản lược)", en: "Illustration: the Data tab (simplified)" } }]
        ] }
      ],
      giang: [["Do not type the id yourself; a repeated id gives an error.", "Đừng tự gõ mã; gõ trùng mã sẽ bị báo lỗi."]],
      lenh: [["Enter the four composers.", "Nhập bốn nhạc sĩ."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Sửa và xoá dữ liệu", en: "Period 1 · Editing and deleting" },
      tieu: { vi: "Chỉnh sửa và xoá dòng dữ liệu", en: "Editing and deleting rows" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Sửa:** nháy đúp vào ô, sửa rồi nhấn Enter. Thử sửa Hoàng Việt thành Hoàng Vân, rồi sửa lại như cũ.", en: "**Edit:** double-click the cell, change it and press Enter. Try changing Hoang Viet to Hoang Van, then change it back." } },
          { p: { vi: "**Xoá:** chọn dòng (có thể nhiều dòng) → chuột phải → **Xoá hàng** (Ctrl+Delete) → đồng ý. Thử với một dòng nháp tên “Thử”.", en: "**Delete:** select the rows → right-click → **Delete row** (Ctrl+Delete) → confirm. Practise on a draft row called Thu." } }],
          [{ ds: [
            { vi: "`INSERT INTO nhacsi (tenNhacsi) VALUES ('Đỗ Nhuận');`", en: "`INSERT INTO nhacsi (tenNhacsi) VALUES ('Do Nhuan');` (type the name with accents)" },
            { vi: "`UPDATE nhacsi SET tenNhacsi = 'Hoàng Vân' WHERE idNhacsi = 3;`", en: "`UPDATE nhacsi SET tenNhacsi = 'Hoang Van' WHERE idNhacsi = 3;`" },
            { vi: "`DELETE FROM nhacsi WHERE idNhacsi = 5;`", en: "`DELETE FROM nhacsi WHERE idNhacsi = 5;`" },
            { vi: "Đây là câu lệnh HeidiSQL sinh ra (mở rộng, để biết).", en: "These are the statements HeidiSQL makes (extra, for reference)." }
          ] }]
        ] },
        { ghiNho: [
          { vi: "Mã tự tăng không dùng lại số đã xoá: có 1–4, thêm dòng nháp được 5, xoá rồi thêm mới được 6.", en: "Auto-increment never reuses a deleted id: with 1–4, a draft row gets 5; delete it and the next row gets 6." },
          { vi: "Kiểm tra dòng đang chọn trước khi xoá; Ctrl+Z không lấy lại được.", en: "Check the selected rows before deleting; Ctrl+Z cannot bring them back." }
        ] }
      ],
      giang: [["UPDATE without WHERE changes every row. Always check the WHERE part.", "UPDATE thiếu WHERE sẽ sửa mọi dòng. Luôn kiểm tra phần WHERE."]],
      hoiGV: [["After deleting the draft row 5, what id does the next row get?", "Xoá dòng nháp mã 5, dòng tiếp theo nhận mã mấy?", "Mã 6."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: chạy INSERT, UPDATE, DELETE (Python + SQLite)", en: "Hands-on: running INSERT, UPDATE and DELETE (Python + SQLite)" },
      khoi: [
        { so: [
          { vi: "Bảng nhacsi có sẵn 4 nhạc sĩ. Mỗi dòng ở ô dữ liệu vào là một câu lệnh SQL.", en: "nhacsi already has 4 composers. Each line in the input box is one SQL statement." },
          { vi: "Chạy mẫu: thêm dòng nháp, xoá nó, thêm Nguyễn Văn Tí. Xem Nguyễn Văn Tí nhận mã mấy. Lần đầu có thể chờ vài giây.", en: "The sample adds a draft row, deletes it, then adds Nguyen Van Ti. See which id he gets. The first run may take a few seconds." }
        ] },
        { py: "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE nhacsi (idNhacsi INTEGER PRIMARY KEY AUTOINCREMENT, tenNhacsi VARCHAR(255) NOT NULL)\")\nfor ten in [\"Đỗ Nhuận\", \"Văn Cao\", \"Hoàng Việt\", \"Nguyễn Tài Tuệ\"]:\n    db.execute(\"INSERT INTO nhacsi (tenNhacsi) VALUES (?)\", (ten,))\n\nwhile True:\n    try:\n        lenh = input(\"SQL> \").strip()\n    except EOFError:\n        break\n    if not lenh:\n        break\n    if not lenh.upper().startswith((\"INSERT\", \"UPDATE\", \"DELETE\")):\n        print(\"  Only INSERT, UPDATE or DELETE here.\")\n        continue\n    try:\n        cur = db.execute(lenh)\n        print(\"  OK,\", cur.rowcount, \"row(s) affected\")\n    except sqlite3.Error as loi:\n        print(\"  ERROR:\", loi)\n\nprint(\"Table nhacsi now:\")\nfor dong in db.execute(\"SELECT * FROM nhacsi\"):\n    print(\" \", dong[0], dong[1])", vao: "INSERT INTO nhacsi (tenNhacsi) VALUES ('Thử');\nDELETE FROM nhacsi WHERE idNhacsi = 5;\nINSERT INTO nhacsi (tenNhacsi) VALUES ('Nguyễn Văn Tí');" },
        { hoi: { cau: { vi: "Thêm dòng `UPDATE nhacsi SET tenNhacsi = 'X';` (không có WHERE) thì sao?", en: "What happens if you add `UPDATE nhacsi SET tenNhacsi = 'X';` (no WHERE)?" }, chon: [{ vi: "Chỉ dòng đầu bị sửa", en: "Only the first row changes" }, { vi: "Mọi dòng đều thành X", en: "Every row becomes X" }, { vi: "Báo lỗi", en: "An error" }], dung: 1, giai: { vi: "Không có WHERE thì UPDATE áp dụng cho tất cả các dòng.", en: "Without WHERE, UPDATE applies to all rows." } } }
      ],
      giang: [["Watch the id of Nguyen Van Ti: it is 6, not 5.", "Chú ý mã của Nguyễn Văn Tí: là 6, không phải 5."]],
      lenh: [["Add an UPDATE line of your own.", "Thêm một dòng UPDATE của em."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · 2. Truy xuất trên thẻ Dữ liệu", en: "Period 1 · 2. Retrieving on the Data tab" },
      tieu: { vi: "Xem, sắp xếp và lọc dữ liệu", en: "Viewing, sorting and filtering" },
      khoi: [
        { bang: {
          dau: [{ vi: "Công việc", en: "Job" }, { vi: "Thao tác trong HeidiSQL", en: "In HeidiSQL" }],
          hang: [
            [{ vi: "Xem toàn bộ", en: "View all" }, { vi: "Chọn bảng, chọn thẻ Dữ liệu", en: "Select the table, open the Data tab" }],
            [{ vi: "Sắp xếp", en: "Sort" }, { vi: "Nháy tên trường ở hàng tiêu đề; mũi tên lên: tăng dần, xuống: giảm dần; nháy tiếp để đổi chiều", en: "Click the field name in the header; arrow up: ascending, down: descending; click again to switch" }],
            [{ vi: "Tìm kiếm (lọc)", en: "Search (filter)" }, { vi: "Chuột phải vào ô cần tìm → **Quick Filter** → chọn điều kiện; bỏ lọc: Dọn dẹp và Lọc", en: "Right-click a cell → **Quick Filter** → choose a condition; to clear: Clear filter" }]
          ] } },
        { p: { vi: "Quick Filter tạo ra điều kiện giống WHERE của SQL, hiện ở khung lọc phía trên lưới, ví dụ `tenNhacsi LIKE '%Văn%'`.", en: "Quick Filter makes a condition like SQL's WHERE, shown in the filter box above the grid, for example `tenNhacsi LIKE '%Van%'` (with the accent)." } }
      ],
      giang: [["The filter box shows the SQL condition. You are already writing WHERE without knowing it.", "Khung lọc hiện điều kiện SQL. Các em đã viết WHERE mà không biết."]],
      hoiGV: [["How do you list composers from the largest id to the smallest?", "Làm sao hiện nhạc sĩ theo mã từ lớn đến nhỏ?", "Nháy tên trường idNhacsi đến khi mũi tên chỉ xuống: 4, 3, 2, 1."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Trường tự tăng nên để trống khi chèn hàng.", en: "An auto-increment field should be left empty when inserting.", dung: true },
          { vi: "Xoá mã 5 rồi thêm mới, dòng mới lại có mã 5.", en: "After deleting id 5, the new row gets id 5 again.", dung: false, giai: { vi: "Nhận mã 6; mã đã xoá không dùng lại.", en: "It gets 6; deleted ids are not reused." } },
          { vi: "Nhấn Ctrl+Z lấy lại được dòng đã xoá.", en: "Ctrl+Z brings back a deleted row.", dung: false, giai: { vi: "Dữ liệu đã xoá không lấy lại được.", en: "Deleted data cannot be recovered." } },
          { vi: "Nháy tên trường ở hàng tiêu đề để sắp xếp.", en: "Click a field name in the header to sort.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Câu truy vấn SQL", en: "Period 2 · 3. SQL queries" },
      tieu: { vi: "SELECT … FROM … WHERE … ORDER BY", en: "SELECT … FROM … WHERE … ORDER BY" },
      khoi: [
        { cot: [
          [{ p: { vi: "Thêm Nguyễn Văn Tí, Phan Nhân, Phan Huỳnh Điểu (mã 5, 6, 7). Lấy nhạc sĩ có tên bắt đầu bằng P, sắp theo tên: chọn mymusic → thẻ **Truy vấn** → gõ câu lệnh → **F9**.", en: "Add Nguyen Van Ti, Phan Nhan and Phan Huynh Dieu (ids 5, 6, 7). List composers whose names start with P, by name: select mymusic → **Query** tab → type → **F9**." } },
          { ds: [
            { vi: "`SELECT idNhacsi, tenNhacsi FROM nhacsi`", en: "`SELECT idNhacsi, tenNhacsi FROM nhacsi`" },
            { vi: "`WHERE tenNhacsi LIKE 'P%' ORDER BY tenNhacsi;`", en: "`WHERE tenNhacsi LIKE 'P%' ORDER BY tenNhacsi;`" },
            { vi: "Kết quả: 7 Phan Huỳnh Điểu; 6 Phan Nhân (H đứng trước N).", en: "Result: 7 Phan Huynh Dieu; 6 Phan Nhan (H comes before N)." }
          ] }],
          [{ hinh: "tin11-bai21/tin11-h21-2.svg", alt: "Thực hiện câu truy vấn ở thẻ Truy vấn", chu: { vi: "Minh hoạ: thẻ Truy vấn (sơ đồ giản lược)", en: "Illustration: the Query tab (simplified)" } }]
        ] },
        { bang: {
          dau: [{ vi: "Mệnh đề", en: "Clause" }, { vi: "Ý nghĩa", en: "Meaning" }],
          hang: [
            ["SELECT", { vi: "Các trường cần lấy (dấu * là tất cả)", en: "Fields to show (* means all)" }],
            ["FROM", { vi: "Bảng nguồn (có thể ghi mymusic.nhacsi)", en: "Source table (can be mymusic.nhacsi)" }],
            ["WHERE", { vi: "Điều kiện: =, >, <, >=, <=, <>, IN, LIKE, AND, OR, NOT", en: "Condition: =, >, <, >=, <=, <>, IN, LIKE, AND, OR, NOT" }],
            ["ORDER BY", { vi: "Sắp xếp: ASC tăng dần (mặc định), DESC giảm dần", en: "Order: ASC ascending (default), DESC descending" }]
          ] } }
      ],
      giang: [["In LIKE, % means any characters and _ means exactly one character.", "Trong LIKE, % là dãy kí tự bất kì, _ là đúng một kí tự."]],
      lenh: [["Read the query aloud in English.", "Đọc câu truy vấn thành lời tiếng Anh."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: chạy câu truy vấn SELECT (Python + SQLite)", en: "Hands-on: running SELECT queries (Python + SQLite)" },
      khoi: [
        { so: [
          { vi: "Bảng nhacsi có 7 nhạc sĩ (mã 1–7). Gõ một câu SELECT, chương trình in kết quả.", en: "nhacsi has 7 composers (ids 1–7). Type one SELECT query and the program prints the result." },
          { vi: "Thử các câu ở slide sau. SQLite trong trang xếp chữ hoa có dấu (như Đ) xuống cuối; MySQL với utf8mb4_general_ci coi Đ như D.", en: "Try the queries on the next slide. SQLite on this page puts accented capitals (like D with a bar) last; MySQL with utf8mb4_general_ci treats it like D." }
        ] },
        { py: "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE nhacsi (idNhacsi INTEGER PRIMARY KEY, tenNhacsi VARCHAR(255))\")\ndb.executemany(\"INSERT INTO nhacsi VALUES (?, ?)\", enumerate([\"Đỗ Nhuận\", \"Văn Cao\",\n    \"Hoàng Việt\", \"Nguyễn Tài Tuệ\", \"Nguyễn Văn Tí\", \"Phan Nhân\", \"Phan Huỳnh Điểu\"], start=1))\n\ncau = input(\"Query: \").strip()\nif any(c in cau for c in \"‘’“”\"):\n    print(\"ERROR: use straight single quotes ' ' in SQL, not curly quotes.\")\nelif not cau.upper().startswith(\"SELECT\"):\n    print(\"Only SELECT queries here.\")\nelse:\n    try:\n        cur = db.execute(cau)\n        ten_cot = [c[0] for c in cur.description]\n        dong = cur.fetchall()\n        print(\" | \".join(ten_cot))\n        for d in dong:\n            print(\" | \".join(str(x) for x in d))\n        print(len(dong), \"row(s)\")\n    except sqlite3.Error as loi:\n        print(\"ERROR:\", loi)", vao: "SELECT idNhacsi, tenNhacsi FROM nhacsi WHERE tenNhacsi LIKE 'P%' ORDER BY tenNhacsi;" },
        { hoi: { cau: { vi: "Câu `SELECT * FROM nhacsi WHERE tenNhacsi = 'P%';` cho mấy dòng?", en: "How many rows does `SELECT * FROM nhacsi WHERE tenNhacsi = 'P%';` return?" }, chon: [{ vi: "2 dòng", en: "2 rows" }, { vi: "0 dòng", en: "0 rows" }, { vi: "7 dòng", en: "7 rows" }], dung: 1, giai: { vi: "Dấu = so với đúng chuỗi “P%”; tìm theo mẫu phải dùng LIKE.", en: "= compares with the exact text P%; patterns need LIKE." } } }
      ],
      giang: [["Predict first, then run. Was your prediction right?", "Dự đoán trước rồi chạy. Dự đoán có đúng không?"]],
      lenh: [["Change the query and run again.", "Đổi câu truy vấn và chạy lại."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Ví dụ và lỗi thường gặp", en: "Period 2 · Examples and common errors" },
      tieu: { vi: "Dự đoán kết quả, tránh lỗi", en: "Predict the results, avoid the errors" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Câu truy vấn", en: "Query" }, { vi: "Kết quả", en: "Result" }],
            hang: [
              ["... WHERE idNhacsi > 5", { vi: "6 Phan Nhân; 7 Phan Huỳnh Điểu", en: "6 Phan Nhan; 7 Phan Huynh Dieu" }],
              ["... WHERE tenNhacsi IN ('Phan Nhân', 'Hoàng Việt')", { vi: "3 Hoàng Việt; 6 Phan Nhân", en: "3 Hoang Viet; 6 Phan Nhan" }],
              ["... WHERE tenNhacsi LIKE '%Văn%'", { vi: "2 Văn Cao; 5 Nguyễn Văn Tí", en: "2 Van Cao; 5 Nguyen Van Ti" }],
              ["... LIKE 'P%' AND (idNhacsi = 1 OR idNhacsi = 2)", { vi: "Không có dòng nào", en: "No rows" }]
            ] } }],
          [{ ds: [
            { vi: "Nháy cong ‘P%’ (chép từ Word, PowerPoint): MySQL báo lỗi. Dùng nháy đơn thẳng 'P%'.", en: "Curly quotes (copied from Word or PowerPoint): MySQL shows an error. Use straight single quotes 'P%'." },
            { vi: "`= 'P%'` không tìm theo mẫu; phải dùng LIKE.", en: "`= 'P%'` does not match a pattern; use LIKE." },
            { vi: "Sai tên trường (tenNhansi): lỗi không biết cột.", en: "A wrong field name (tenNhansi): unknown column error." },
            { vi: "A AND B OR C được hiểu là (A AND B) OR C: dùng ngoặc.", en: "A AND B OR C means (A AND B) OR C: use brackets." }
          ] }]
        ] }
      ],
      giang: [["Without ORDER BY the order is not guaranteed. Add ORDER BY when order matters.", "Không có ORDER BY thì thứ tự không được bảo đảm. Cần thứ tự thì thêm ORDER BY."]],
      hoiGV: [["Write the query: names with ids 2 to 4, largest first.", "Viết truy vấn: tên các nhạc sĩ mã 2 đến 4, mã lớn trước.", "SELECT tenNhacsi FROM nhacsi WHERE idNhacsi >= 2 AND idNhacsi <= 4 ORDER BY idNhacsi DESC; → Nguyễn Tài Tuệ, Hoàng Việt, Văn Cao."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Bảng casi và bảng tinh", en: "The tables casi and tinh" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:** nhập casi: 1 Trần Khánh, 2 Lê Dung, 3 Tân Nhàn, 4 Quốc Hương, 5 Doãn Tần; rồi truy xuất.", en: "**Practice:** enter casi: 1 Tran Khanh, 2 Le Dung, 3 Tan Nhan, 4 Quoc Huong, 5 Doan Tan; then retrieve." } },
          { ds: [
            { vi: "`SELECT * FROM casi ORDER BY tenCasi;`", en: "`SELECT * FROM casi ORDER BY tenCasi;`" },
            { vi: "`SELECT * FROM casi WHERE tenCasi LIKE 'T%';` → Trần Khánh, Tân Nhàn", en: "`SELECT * FROM casi WHERE tenCasi LIKE 'T%';` → Tran Khanh, Tan Nhan" },
            { vi: "`SELECT tenCasi FROM casi WHERE idCasi >= 2 AND idCasi <= 4;`", en: "`SELECT tenCasi FROM casi WHERE idCasi >= 2 AND idCasi <= 4;`" }
          ] }],
          [{ p: { vi: "**Vận dụng:** nhập bảng tinh (CSDL mylist): An Giang, Bến Tre, Bình Định, Đồng Tháp, Hà Nội, Hải Phòng, Quảng Trị.", en: "**Application:** enter tinh (database mylist): An Giang, Ben Tre, Binh Dinh, Dong Thap, Ha Noi, Hai Phong, Quang Tri." } },
          { ds: [
            { vi: "`SELECT * FROM tinh WHERE tenTinh LIKE 'B%';`", en: "`SELECT * FROM tinh WHERE tenTinh LIKE 'B%';`" },
            { vi: "`SELECT tenTinh FROM tinh WHERE idTinh IN (1, 4, 7);`", en: "`SELECT tenTinh FROM tinh WHERE idTinh IN (1, 4, 7);`" },
            { vi: "Danh sách có trước đợt sắp xếp 2025 (Bến Tre, Bình Định đã hợp nhất với tỉnh khác). Cập nhật lại cho đúng thực tế cũng là bài tập cập nhật dữ liệu.", en: "This list is from before the 2025 reorganisation (Ben Tre and Binh Dinh have merged with other provinces). Updating it to match today is also an updating exercise." }
          ] }]
        ] }
      ],
      giang: [["Use the Data tab to enter rows and the Query tab to ask questions.", "Dùng thẻ Dữ liệu để nhập, thẻ Truy vấn để hỏi."]],
      hoiGV: [["Which provinces start with H, ordered by name?", "Những tỉnh nào bắt đầu bằng H, sắp theo tên?", "5 Hà Nội, 6 Hải Phòng."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI chuyển câu hỏi thành SQL", en: "AI turns questions into SQL" },
      khoi: [
        { ds: [
          { vi: "Có thể hỏi AI: “Viết câu SQL lấy các ca sĩ có tên chứa chữ Hương trong bảng casi(idCasi, tenCasi)”.", en: "You can ask AI: “Write SQL to get the singers whose names contain Huong from casi(idCasi, tenCasi)”." },
          { vi: "Luôn chạy thử trên dữ liệu thật và đối chiếu kết quả với điều em mong đợi.", en: "Always run it on real data and compare the result with what you expect." }
        ] },
        { hoi: { cau: { vi: "AI viết `DELETE FROM casi WHERE tenCasi LIKE '%Hương%';` cho câu hỏi “tìm ca sĩ”. Em làm gì?", en: "For “find the singers”, AI writes `DELETE FROM casi WHERE tenCasi LIKE '%Huong%';`. What do you do?" }, chon: [{ vi: "Chạy ngay", en: "Run it at once" }, { vi: "Không chạy; sửa DELETE thành SELECT *", en: "Do not run it; change DELETE to SELECT *" }, { vi: "Xoá bảng casi", en: "Drop the table casi" }], dung: 1, giai: { vi: "Đọc kĩ trước khi chạy: DELETE xoá dữ liệu, không lấy lại được.", en: "Read before you run: DELETE removes data for good." } } }
      ],
      giang: [["Read every query before you run it, especially UPDATE and DELETE.", "Đọc kĩ mọi câu lệnh trước khi chạy, nhất là UPDATE và DELETE."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Nêu cách thêm một hàng mới trên thẻ Dữ liệu.", en: "How do you add a new row on the Data tab?" }, dap: { vi: "Chuột phải vùng dữ liệu → Chèn hàng (hoặc phím Insert), nháy đúp ô để nhập.", en: "Right-click the data area → Insert row (or press Insert), double-click cells to type." } },
          { cau: { vi: "ORDER BY … DESC sắp xếp thế nào?", en: "How does ORDER BY … DESC sort?" }, chon: [{ vi: "Tăng dần", en: "Ascending" }, { vi: "Giảm dần", en: "Descending" }, { vi: "Ngẫu nhiên", en: "Randomly" }], dung: 1, dap: { vi: "Giảm dần.", en: "Descending." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Trong LIKE, dấu % và _ nghĩa là gì?", en: "In LIKE, what do % and _ mean?" }, dap: { vi: "% là dãy kí tự bất kì (có thể rỗng); _ là đúng một kí tự.", en: "% is any run of characters (even none); _ is exactly one character." } },
          { cau: { vi: "Viết điều kiện: tên chứa “Văn”.", en: "Write the condition: names containing Van." }, dap: { vi: "WHERE tenNhacsi LIKE '%Văn%'", en: "WHERE tenNhacsi LIKE '%Van%' (with the accent)" } },
          { cau: { vi: "Phím nào thực hiện truy vấn trong HeidiSQL?", en: "Which key runs a query in HeidiSQL?" }, dap: { vi: "F9 (hoặc nút tam giác ▶).", en: "F9 (or the triangle button ▶)." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "QUERY", hang: [
          { dap: "QUICK", vt: 0, goiY: { vi: "… Filter: lọc nhanh trên thẻ Dữ liệu.", en: "… Filter: fast filtering on the Data tab." } },
          { dap: "UPDATE", vt: 0, goiY: { vi: "Câu lệnh sửa dữ liệu đã có.", en: "The statement that changes existing data." } },
          { dap: "SELECT", vt: 1, goiY: { vi: "Từ đầu tiên của câu truy vấn.", en: "The first word of a query." } },
          { dap: "ORDER", vt: 1, goiY: { vi: "… BY: sắp xếp kết quả.", en: "… BY: sorts the result." } },
          { dap: "KEY", vt: 2, goiY: { vi: "PRIMARY …: khoá chính, như idNhacsi.", en: "PRIMARY …: like idNhacsi." } }
        ], loiKet: { vi: "QUERY – câu truy vấn: hỏi CSDL bằng SQL.", en: "QUERY – asking the database in SQL." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Thẻ Dữ liệu: Chèn hàng để thêm, nháy đúp ô để sửa, Xoá hàng để xoá; nháy tên trường để sắp xếp; Quick Filter để lọc.", en: "Data tab: Insert row to add, double-click to edit, Delete row to delete; click a field name to sort; Quick Filter to filter." },
          { vi: "Câu truy vấn: SELECT trường FROM bảng WHERE điều kiện ORDER BY trường ASC/DESC; chạy ở thẻ Truy vấn bằng F9.", en: "Query: SELECT fields FROM table WHERE condition ORDER BY field ASC/DESC; run on the Query tab with F9." },
          { vi: "LIKE cho mẫu; chuỗi trong SQL dùng nháy đơn thẳng.", en: "LIKE for patterns; SQL text uses straight single quotes." }
        ] },
        { so: [
          { vi: "Cập nhật bảng tinh cho đúng đơn vị hành chính hiện nay.", en: "Update tinh to match today's provinces." },
          { vi: "Hoàn thành Worksheet 21.", en: "Finish Worksheet 21." },
          { vi: "Chuẩn bị Bài 22. Thực hành cập nhật bảng dữ liệu có tham chiếu.", en: "Prepare for Lesson 22. Practice: updating tables that reference other tables." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 22. Thực hành cập nhật bảng dữ liệu có tham chiếu.", en: "See you in Lesson 22. Practice: updating tables that reference other tables." } }],
      giang: [["Thank you, everyone. Next time: data in tables with foreign keys.", "Cảm ơn cả lớp. Lần sau: dữ liệu trong bảng có khoá ngoài."]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Is searching for a song updating or retrieving?", "Tìm một bài hát là cập nhật hay truy xuất?", "Retrieving."]]}, "7": {"l": [["Open the Data tab and insert a new row.", "Mở thẻ Data và chèn một hàng mới."]], "t": [["insert", "/ɪnˈsɜːt/", "chèn, thêm"]]}, "8": {"g": [["Always check the WHERE part before you run UPDATE or DELETE.", "Luôn kiểm tra phần WHERE trước khi chạy UPDATE hoặc DELETE."]], "t": [["update", "/ʌpˈdeɪt/", "cập nhật"]]}, "9": {"q": [["What does UPDATE without WHERE do?", "UPDATE không có WHERE thì làm gì?", "It changes every row (sửa tất cả các hàng)."]]}, "10": {"l": [["Click a column name to sort the table.", "Nháy tên cột để sắp xếp bảng."]], "t": [["filter", "/ˈfɪltə/", "lọc"]]}, "11": {"l": [["Show me with your fingers: one for true, two for false.", "Giơ một ngón nếu đúng, hai ngón nếu sai."]]}, "12": {"g": [["SELECT says which fields, FROM says which table, WHERE says which rows.", "SELECT chọn trường, FROM chọn bảng, WHERE chọn hàng."]], "t": [["query", "/ˈkwɪəri/", "truy vấn"]]}, "14": {"m": "Cho HS đoán kết quả trước khi chạy, rồi so sánh."}, "15": {"l": [["Write each query in your notebook first.", "Viết từng câu truy vấn vào vở trước."]]}, "16": {"q": [["Why must we never run a DELETE that AI writes for a search?", "Vì sao không chạy câu DELETE mà AI viết cho việc tìm kiếm?", "DELETE removes data; a search only needs SELECT."]]}, "19": {"l": [["Read the query aloud in English.", "Đọc to câu truy vấn bằng tiếng Anh."]], "m": "Mời HS đọc một câu SELECT thành câu tiếng Anh tự nhiên, ví dụ: Show the names of the composers, sorted by name."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
