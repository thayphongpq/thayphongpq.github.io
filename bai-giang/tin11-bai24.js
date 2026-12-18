/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 24. Thực hành sao lưu dữ liệu · 2 tiết (90 phút) · Chủ đề 6 (bài cuối chủ đề)
   Nguồn: SGK Tin học 11 KNTT trang 113–115 (qua trang tóm tắt tin-hoc/tin11-bai24.html). Chưa đối chiếu với tệp PowerPoint Bài 24 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: tên bảng chọn và tuỳ chọn Export database as SQL theo phiên bản HeidiSQL ở phòng máy; mysqldump (slide 14) là mở rộng, SGK không nêu;
   slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI) là mở rộng. Hai chương trình Python tự viết, mô phỏng tệp sao lưu kiểu HeidiSQL bằng SQLite trong trang.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai24/. */
window.BAI_GIANG = {
  ma: "tin11-bai24",
  tieuDe: { vi: "Bài 24. Thực hành sao lưu dữ liệu", en: "Lesson 24. Practice: backing up data" },
  tomTat: "../tin-hoc/tin11-bai24.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Phòng máy có MySQL, HeidiSQL, CSDL mymusic đủ dữ liệu; mỗi máy một thư mục D:\\SaoLuu (hoặc USB); ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A computer lab with MySQL, HeidiSQL and mymusic with full data; a folder D:\\SaoLuu (or a USB drive) on each computer; TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 24 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 24 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn Bài 13 (bảo mật, an toàn hệ CSDL) và các câu lệnh CREATE TABLE, INSERT INTO.", en: "Review Lesson 13 (database security and safety) and the statements CREATE TABLE and INSERT INTO." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của HeidiSQL và một phần Worksheet 24. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh trên giao diện. Lớp khá: Mức 3 – HS trình bày quy trình sao lưu bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, HeidiSQL's English interface and part of Worksheet 24. New classes: Level 1 – only the word list and the command names. Stronger classes: Level 3 – Ss present the backup steps in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 24 và giao diện HeidiSQL; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "back up", am: "/bæk ʌp/", nghia: "sao lưu (động từ)", cau: "Back up the database every week." },
        { tu: "restore", am: "/rɪˈstɔː(r)/", nghia: "phục hồi", cau: "We restore mymusic from the file." },
        { tu: "export", am: "/ɪkˈspɔːt/", nghia: "xuất ra", cau: "Export the database as SQL." },
        { tu: "load", am: "/ləʊd/", nghia: "nạp", cau: "Load the SQL file into the Query tab." },
        { tu: "drop", am: "/drɒp/", nghia: "xoá bỏ (bảng, CSDL)", cau: "Drop the old table before creating it." },
        { tu: "copy", am: "/ˈkɒpi/", nghia: "bản sao", cau: "Keep a copy on a USB drive." },
        { tu: "regularly", am: "/ˈreɡjələli/", nghia: "thường xuyên, định kì", cau: "Back up regularly." },
        { tu: "incident", am: "/ˈɪnsɪdənt/", nghia: "sự cố", cau: "After an incident, restore the latest backup." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả quy trình", en: "Describing a procedure" }, mau: ["First, select the database. Then choose Tools, Export database as SQL.", "Finally, click Export."] },
          { chucNang: { vi: "Nêu lí do", en: "Giving reasons" }, mau: ["We choose Drop so that old tables are removed first.", "Keep a copy elsewhere in case the disk fails."] },
          { chucNang: { vi: "Kiểm tra kết quả", en: "Checking a result" }, mau: ["The table has nine rows again.", "The file contains CREATE TABLE and INSERT statements."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc các tuỳ chọn Drop, Create, Delete + insert, Single .sql file và đọc tệp sao lưu do chương trình tạo.", en: "Ss use English when they read the options Drop, Create, Delete + insert and Single .sql file and read the backup file made by the program." }
      },
      c4: {
        content: { vi: "Sao lưu CSDL hoặc một số bảng ra tệp .sql bằng Export database as SQL; ý nghĩa các tuỳ chọn; phục hồi bằng Load SQL file và chạy F9; di chuyển CSDL sang máy khác.", en: "Backing up a database or some tables to a .sql file with Export database as SQL; what the options mean; restoring with Load SQL file and F9; moving a database to another computer." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả quy trình, nêu lí do, kiểm tra kết quả.", en: "Use the frames in b) to describe the procedure, give reasons and check results." },
        cognition: { vi: "Dự đoán hậu quả của từng tuỳ chọn; lập kế hoạch sao lưu định kì; đánh giá rủi ro khi phục hồi từ bản cũ.", en: "Predict what each option does; plan regular backups; judge the risk of restoring an old backup." },
        culture: { vi: "Thói quen bảo vệ dữ liệu; trách nhiệm giữ kín tệp sao lưu có dữ liệu riêng tư.", en: "The habit of protecting data; responsibility for keeping backups with private data safe." }
      },
      phieu: {
        tomTat: [
          "Backing up means making a copy of a database (table structures and data) and storing it elsewhere; restoring means rebuilding the database from that copy.",
          "In HeidiSQL: select the database, Tools, Export database as SQL, tick the tables, choose Drop/Create, Data, Output and Filename, then click Export.",
          "To restore: File, Load SQL file, open the .sql file, run it with F9, then press F5 to refresh.",
          "Back up regularly, name files with the date and keep a copy away from the server."
        ],
        viDu: {
          de: "Back up only the table banthuam and test the restore.",
          buoc: [
            "Step 1 – Export database as SQL, tick only banthuam; untick Drop for the database; Table(s): Drop, Create; Data: Delete + insert.",
            "Step 2 – Run DELETE FROM banthuam WHERE idBanthuam > 5; the table now has 5 rows.",
            "Step 3 – Select mymusic, load banthuam.sql, press F9 and F5: the table has 9 rows again."
          ]
        },
        cau: [
          { loai: "chon", de: "Which HeidiSQL command creates a backup file?", chon: ["Load SQL file", "Export database as SQL", "Create new table", "Refresh (F5)"], dung: 1, dap: "B. Export database as SQL." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["back up", "sao lưu"], ["restore", "phục hồi"], ["export", "xuất ra"], ["incident", "sự cố"]], dap: "1 – sao lưu; 2 – phục hồi; 3 – xuất ra; 4 – sự cố." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "A .sql backup file is a text file of SQL statements.", dung: true }, { en: "With Data: No data, the file restores all the rows.", dung: false }, { en: "Restoring an old backup with Drop loses later changes.", dung: true }, { en: "Keeping the only backup on the server's disk is safe.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "You delete rows with idBanthuam > 5 from banthuam (9 rows). How many rows are left, and how many after restoring?", dap: "5 rows are left; 9 rows after restoring." },
          { loai: "giaiThich", de: "Explain in English how to move a database to another computer.", dap: "Export it as a .sql file on the old computer, copy the file (USB, network or cloud), then load and run it in HeidiSQL on the new computer and check the tables." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 24, trang 113–115."
      },
      danhGia: {
        vatLi: [
          { vi: "Sao lưu được CSDL mymusic và riêng bảng banthuam ra tệp .sql.", en: "Backs up mymusic and the table banthuam to .sql files." },
          { vi: "Phục hồi được dữ liệu từ tệp sao lưu và kiểm tra kết quả.", en: "Restores data from a backup file and checks the result." },
          { vi: "Giải thích được các tuỳ chọn Drop, Create, Data.", en: "Explains the options Drop, Create and Data." }
        ],
        ngonNgu: [
          { vi: "Dùng first, then, finally khi mô tả quy trình.", en: "Uses first, then and finally to describe a procedure." },
          { vi: "Dùng đúng back up, restore, export, load.", en: "Uses back up, restore, export and load correctly." }
        ],
        exit: [
          { vi: "Nêu hai việc giúp bản sao lưu an toàn.", en: "Name two things that keep a backup safe." },
          { vi: "Chọn Data là No data thì tệp sao lưu thiếu gì?", en: "What is missing from the backup if Data is No data?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: chính sách an toàn dữ liệu", en: "Warm-up: a data safety policy" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu cách khai thác chức năng sao lưu, phục hồi.", en: "Know the objectives; meet the key words; say how to use backup and restore." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ý kiến nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What if the school's database disappears tonight?", "Nếu CSDL của trường biến mất đêm nay thì sao?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["How often should we back up?", "Nên sao lưu bao lâu một lần?"]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["We should keep a copy elsewhere.", "Nên cất một bản ở nơi khác."]] },
          ketLuan: { vi: "GV chốt: sao lưu định kì, cất nơi khác, kiểm tra phục hồi được.", en: "T concludes: back up regularly, store copies elsewhere and test that they restore.", noi: [["A backup you never tested may not work.", "Bản sao chưa từng thử có thể không dùng được."]] }
        } },
      { ten: { vi: "Sao lưu CSDL mymusic", en: "Backing up mymusic" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Hiểu sao lưu, phục hồi; tạo tệp mymusic.sql; đọc được nội dung tệp.", en: "Understand backup and restore; make mymusic.sql; read the file." },
        noiDung: { vi: "Khái niệm; Nhiệm vụ 1 và các tuỳ chọn; chương trình mô phỏng tệp sao lưu; nội dung tệp, câu hỏi tuỳ chọn; Đúng/Sai.", en: "Concepts; Task 1 and the options; the backup-file program; the file contents and the options question; true/false." },
        sanPham: { vi: "Tệp mymusic.sql trong thư mục SaoLuu.", en: "The file mymusic.sql in the SaoLuu folder." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu khái niệm (slide 7), làm mẫu Nhiệm vụ 1 (slide 8), giao chạy chương trình (slide 9), mở tệp bằng Notepad (slide 10).", en: "T introduces the concepts (slide 7), demonstrates Task 1 (slide 8), sets the program (slide 9) and opens the file in Notepad (slide 10).", noi: [["Tick all the tables, then choose the options.", "Đánh dấu đủ các bảng rồi chọn tuỳ chọn."]] },
          thucHien: { vi: "HS sao lưu mymusic; chạy chương trình với các lựa chọn khác nhau.", en: "Ss back up mymusic; they run the program with different choices.", noi: [["Open the file. What statements do you see?", "Mở tệp. Em thấy những câu lệnh nào?"]] },
          baoCao: { vi: "Nhóm trình bày nội dung tệp; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups describe the file; the class plays true/false (slide 11).", noi: [["The file has CREATE TABLE and INSERT.", "Tệp có CREATE TABLE và INSERT."]] },
          ketLuan: { vi: "GV chốt các bước và ý nghĩa các tuỳ chọn.", en: "T sums up the steps and the options.", noi: [["Drop, Create, Delete + insert, Single .sql file.", "Drop, Create, Delete + insert, Single .sql file."]] }
        } },
      { ten: { vi: "Phục hồi, luyện tập, vận dụng", en: "Restoring, practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Phục hồi CSDL từ tệp; sao lưu và phục hồi riêng một bảng; di chuyển CSDL.", en: "Restore a database from a file; back up and restore one table; move a database." },
        noiDung: { vi: "Nhiệm vụ 2; chương trình mô phỏng sự cố và phục hồi; lỗi thường gặp, mysqldump mở rộng; luyện tập banthuam, vận dụng; AI.", en: "Task 2; the incident-and-restore program; common errors and mysqldump (extension); practice with banthuam and application; AI." },
        sanPham: { vi: "CSDL phục hồi đủ 9 bản thu âm; tệp banthuam.sql; kế hoạch di chuyển CSDL.", en: "The restored database with 9 recordings; banthuam.sql; a plan to move the database." },
        toChuc: {
          chuyenGiao: { vi: "GV hướng dẫn phục hồi (slide 12), giao chạy chương trình (slide 13), nêu lỗi thường gặp (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T guides restoring (slide 12), sets the program (slide 13), shows common errors (slide 14), sets practice and application (slide 15) and discusses AI (slide 16).", noi: [["Only do this on the lab computer, after making a backup.", "Chỉ làm trên máy thực hành, sau khi đã sao lưu."]] },
          thucHien: { vi: "HS tạo sự cố, phục hồi, kiểm tra bằng SELECT COUNT(*); sao lưu riêng banthuam.", en: "Ss make an incident, restore and check with SELECT COUNT(*); they back up banthuam on its own.", noi: [["How many rows before and after?", "Trước và sau có bao nhiêu dòng?"]] },
          baoCao: { vi: "Nhóm báo số dòng trước, sau khi phục hồi; trình bày cách di chuyển CSDL.", en: "Groups report row counts before and after restoring and explain how to move a database.", noi: [["The table has nine rows again.", "Bảng có lại đủ chín dòng."]] },
          ketLuan: { vi: "GV chốt quy trình phục hồi và nguyên tắc cất giữ bản sao.", en: "T sums up the restore steps and the rules for keeping copies.", noi: [["Backups hold all your data, so keep them private.", "Bản sao chứa toàn bộ dữ liệu, nên phải giữ kín."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ DUMP.", en: "A 6-box game; the DUMP crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá DUMP.", en: "Mystery box answers; the keyword DUMP." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết chủ đề và giao nhiệm vụ về nhà", en: "Topic summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính bài và Chủ đề 6; giao nhiệm vụ.", en: "Review the lesson and Topic 6; set homework." },
        noiDung: { vi: "Ghi nhớ; nộp tệp sao lưu; chuẩn bị Bài 25.", en: "Key points; handing in the backup file; preparing for Lesson 25." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 25 (slide 20).", en: "T comments and asks Ss to prepare Lesson 25 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 6. Thực hành tạo và khai thác cơ sở dữ liệu", en: "Topic 6. Practice: creating and using a database" },
      tieu: { vi: "Bài 24. Thực hành sao lưu dữ liệu", en: "Lesson 24. Practice: backing up data" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. mymusic took us five lessons to build.", "Chào cả lớp. Ta mất năm bài mới xây xong mymusic."],
        ["Today we make sure we never lose it.", "Hôm nay ta làm sao để không bao giờ mất nó."]
      ],
      lenh: [["Open HeidiSQL and select mymusic.", "Mở HeidiSQL và chọn mymusic."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Sao lưu (backup) được CSDL, hoặc một số bảng của CSDL, ra tệp bằng HeidiSQL.", en: "Back up a database, or some of its tables, to a file with HeidiSQL." },
          { vi: "Phục hồi (restore) được CSDL từ tệp sao lưu.", en: "Restore a database from a backup file." }
        ] }
      ],
      giang: [["This is the last practice lesson of Topic 6.", "Đây là bài thực hành cuối của Chủ đề 6."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Bảo vệ dữ liệu: sao lưu, cất giữ, phục hồi; giữ kín tệp có dữ liệu riêng tư.", en: "Protect data: back up, store and restore; keep files with private data safe." }],
            [{ vi: "AI", en: "AI" }, { vi: "Nhờ AI gợi ý lịch sao lưu và tự đánh giá gợi ý đó.", en: "Ask AI to suggest a backup schedule and judge the suggestion yourself." }]
          ] } }
      ],
      giang: [["Protecting data is part of being a good digital citizen.", "Bảo vệ dữ liệu là một phần của công dân số tốt."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["back up", "/bæk ʌp/", "sao lưu"],
            ["restore", "/rɪˈstɔː(r)/", "phục hồi"],
            ["export", "/ɪkˈspɔːt/", "xuất ra"],
            ["load", "/ləʊd/", "nạp"],
            ["drop", "/drɒp/", "xoá bỏ (bảng, CSDL)"],
            ["copy", "/ˈkɒpi/", "bản sao"],
            ["regularly", "/ˈreɡjələli/", "thường xuyên"],
            ["incident", "/ˈɪnsɪdənt/", "sự cố"]
          ] } }
      ],
      tu: [["restore", "/rɪˈstɔː(r)/", "phục hồi"], ["incident", "/ˈɪnsɪdənt/", "sự cố"]],
      giang: [["Back up, two words, is the verb. Backup, one word, is the noun.", "Back up hai từ là động từ. Backup một từ là danh từ."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Khai thác chức năng sao lưu, phục hồi thế nào?", en: "How do we use backup and restore?" },
      khoi: [
        { p: { vi: "Mỗi tổ chức cần chính sách an toàn dữ liệu; các hệ QTCSDL đều có chức năng sao lưu và phục hồi. Khai thác chúng như thế nào?", en: "Every organisation needs a data safety policy; every DBMS has backup and restore functions. How should we use them?" } },
        { ds: [
          { vi: "**Sao lưu định kì** (hằng ngày, hằng tuần, sau mỗi lần cập nhật quan trọng), cất bản sao ở nơi khác máy chủ.", en: "**Back up regularly** (daily, weekly, after each important update) and store copies away from the server." },
          { vi: "Chọn đúng nội dung: cả CSDL hay một số bảng; cả cấu trúc lẫn dữ liệu.", en: "Choose what to copy: the whole database or some tables; structure and data." },
          { vi: "Khi có sự cố: dùng bản sao gần nhất để phục hồi; kiểm tra định kì bản sao có phục hồi được.", en: "After an incident: restore the latest copy; check regularly that copies can be restored." }
        ] }
      ],
      giang: [["Disks fail, people make mistakes, viruses attack. A backup saves us.", "Ổ đĩa hỏng, người nhầm lẫn, virus tấn công. Bản sao cứu ta."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["back up", "sao lưu"],
          ["restore", "phục hồi"],
          ["export", "xuất ra"],
          ["load", "nạp"],
          ["regularly", "thường xuyên"],
          ["incident", "sự cố"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Sao lưu và phục hồi", en: "Period 1 · 1. Backup and restore" },
      tieu: { vi: "Sao lưu và phục hồi CSDL là gì?", en: "What are backup and restore?" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Sao lưu (backup):** tạo bản sao CSDL (cấu trúc các bảng và dữ liệu) cất ra nơi khác.", en: "**Backup:** making a copy of a database (table structures and data) and storing it elsewhere." },
            { vi: "**Phục hồi (restore):** dùng bản sao dựng lại CSDL khi bị hỏng, xoá nhầm, máy gặp sự cố.", en: "**Restore:** using the copy to rebuild the database after damage, a wrong delete or a computer failure." },
            { vi: "Với MySQL, HeidiSQL ghi bản sao thành tệp văn bản **.sql** chứa các câu lệnh CREATE DATABASE, CREATE TABLE, INSERT INTO…", en: "With MySQL, HeidiSQL writes the copy as a **.sql** text file of statements such as CREATE DATABASE, CREATE TABLE and INSERT INTO…" },
            { vi: "Phục hồi chính là chạy lại các câu lệnh trong tệp.", en: "Restoring simply runs the statements in the file again." }
          ] }],
          [{ hinh: "tin11-bai24/tin11-h24-2.svg", alt: "Sao lưu CSDL ra tệp SQL và phục hồi từ tệp đó", chu: { vi: "Hình 24.2. Sao lưu ra tệp SQL và phục hồi từ tệp đó", en: "Figure 24.2. Backing up to an SQL file and restoring from it" } }]
        ] }
      ],
      giang: [["The backup is a recipe: run it and the database is cooked again.", "Bản sao như một công thức: chạy lại là CSDL được dựng lại."]],
      hoiGV: [["Why is a text file of SQL statements a good backup format?", "Vì sao tệp văn bản chứa câu lệnh SQL là dạng sao lưu tốt?", "Đọc được bằng Notepad, chạy được trên máy MySQL khác, dễ kiểm tra."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Sao lưu CSDL", en: "Period 1 · 2. Backing up a database" },
      tieu: { vi: "Nhiệm vụ 1: sao lưu mymusic thành mymusic.sql", en: "Task 1: back up mymusic as mymusic.sql" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Chọn CSDL mymusic ở cây bên trái.", en: "Select mymusic in the tree on the left." },
            { vi: "**Các công cụ** (Tools) → **Export database as SQL**.", en: "**Tools** → **Export database as SQL**." },
            { vi: "Đánh dấu mymusic và các bảng; thiết đặt các tuỳ chọn (bảng bên).", en: "Tick mymusic and its tables; set the options (table beside)." },
            { vi: "Nháy **Export**, xong thì **Close**.", en: "Click **Export**, then **Close** when it finishes." }
          ] },
          { hinh: "tin11-bai24/tin11-h24-1.svg", alt: "Thiết đặt sao lưu CSDL mymusic thành tệp SQL trong HeidiSQL", chu: { vi: "Hình 24.1. Cửa sổ Export database as SQL (giản lược)", en: "Figure 24.1. The Export database as SQL window (simplified)" } }],
          [{ bang: {
            dau: [{ vi: "Tuỳ chọn", en: "Option" }, { vi: "Thiết đặt", en: "Setting" }, { vi: "Ý nghĩa", en: "Meaning" }],
            hang: [
              ["Database(s)", "Drop, Create", { vi: "Xoá CSDL cũ (nếu có) rồi tạo lại", en: "Drop the old database (if any), then create it" }],
              ["Table(s)", "Drop, Create", { vi: "Xoá bảng cũ rồi tạo lại đúng cấu trúc", en: "Drop old tables, then create them with the right structure" }],
              ["Data", "Delete + insert", { vi: "Xoá dữ liệu đang có rồi chèn lại toàn bộ", en: "Delete existing data, then insert all of it again" }],
              ["Output", "Single .sql file", { vi: "Ghi tất cả vào một tệp", en: "Write everything to one file" }],
              ["Filename", "D:\\SaoLuu\\mymusic.sql", { vi: "Chọn thư mục và tên tệp", en: "Choose the folder and file name" }]
            ] } }]
        ] }
      ],
      giang: [["Menu names may differ a little between HeidiSQL versions and languages.", "Tên bảng chọn có thể hơi khác tuỳ phiên bản và ngôn ngữ giao diện."]],
      lenh: [["Back up mymusic now.", "Sao lưu mymusic ngay bây giờ."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: xem trước tệp sao lưu (Python + SQLite)", en: "Hands-on: previewing a backup file (Python + SQLite)" },
      khoi: [
        { so: [
          { vi: "Chương trình tạo tệp sao lưu kiểu HeidiSQL từ hai bảng nhacsi, casi. Gõ tên các bảng cần sao lưu (all là tất cả); thêm nodata để thử Data là No data.", en: "The program makes a HeidiSQL-style backup file from nhacsi and casi. Type the tables to back up (all for every table); add nodata to try Data: No data." },
          { vi: "Ví dụ: `casi` hoặc `all nodata`. Lần đầu có thể chờ vài giây.", en: "For example: `casi` or `all nodata`. The first run may take a few seconds." }
        ] },
        { py: "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE nhacsi (idNhacsi INTEGER PRIMARY KEY AUTOINCREMENT, tenNhacsi VARCHAR(255) NOT NULL)\")\ndb.execute(\"CREATE TABLE casi (idCasi INTEGER PRIMARY KEY AUTOINCREMENT, tenCasi VARCHAR(255) NOT NULL)\")\nfor ten in [\"Đỗ Nhuận\", \"Văn Cao\", \"Hoàng Việt\", \"Nguyễn Tài Tuệ\", \"Nguyễn Văn Tí\", \"Phan Nhân\", \"Phan Huỳnh Điểu\"]:\n    db.execute(\"INSERT INTO nhacsi (tenNhacsi) VALUES (?)\", (ten,))\nfor ten in [\"Trần Khánh\", \"Lê Dung\", \"Tân Nhàn\", \"Quốc Hương\", \"Doãn Tần\"]:\n    db.execute(\"INSERT INTO casi (tenCasi) VALUES (?)\", (ten,))\n\ndef sao_luu(bang, co_du_lieu):\n    dong = []\n    for b in bang:\n        cau_tao = db.execute(\"SELECT sql FROM sqlite_master WHERE name = ?\", (b,)).fetchone()[0]\n        dong.append(\"DROP TABLE IF EXISTS `\" + b + \"`;\")\n        dong.append(cau_tao + \";\")\n        if co_du_lieu:\n            dong.append(\"DELETE FROM `\" + b + \"`;\")\n            gia_tri = [\"(\" + str(r[0]) + \", '\" + r[1] + \"')\" for r in db.execute(\"SELECT * FROM \" + b)]\n            dong.append(\"INSERT INTO `\" + b + \"` VALUES\\n  \" + \",\\n  \".join(gia_tri) + \";\")\n    return \"\\n\".join(dong)\n\nchon = input(\"Tables: \").lower().split()\nco_du_lieu = \"nodata\" not in chon\nbang = [\"nhacsi\", \"casi\"] if \"all\" in chon else [b for b in chon if b in (\"nhacsi\", \"casi\")]\nif not bang:\n    print(\"No table chosen: the file would be empty.\")\nelse:\n    tep = sao_luu(bang, co_du_lieu)\n    print(\"-- mymusic.sql --\")\n    print(tep)\n    print(\"-- \" + str(tep.count(\"INSERT\")) + \" INSERT statement(s), \" + str(len(tep.encode('utf-8'))) + \" bytes\")", vao: "casi" },
        { hoi: { cau: { vi: "Gõ `all nodata`. Tệp sao lưu thiếu loại câu lệnh nào?", en: "Type `all nodata`. Which kind of statement is missing?" }, chon: [{ vi: "CREATE TABLE", en: "CREATE TABLE" }, { vi: "INSERT INTO", en: "INSERT INTO" }, { vi: "DROP TABLE", en: "DROP TABLE" }], dung: 1, giai: { vi: "Chỉ còn cấu trúc; phục hồi sẽ ra bảng rỗng.", en: "Only the structure is left; restoring gives empty tables." } } }
      ],
      giang: [["Look: the backup is just SQL you already know.", "Nhìn xem: tệp sao lưu chỉ là các câu SQL em đã biết."]],
      lenh: [["Try casi, then all, then all nodata.", "Thử casi, rồi all, rồi all nodata."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · Nội dung tệp sao lưu", en: "Period 1 · Inside the backup file" },
      tieu: { vi: "Mở tệp mymusic.sql bằng Notepad", en: "Opening mymusic.sql in Notepad" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "`DROP DATABASE IF EXISTS mymusic;`", en: "`DROP DATABASE IF EXISTS mymusic;`" },
            { vi: "`CREATE DATABASE IF NOT EXISTS mymusic;`", en: "`CREATE DATABASE IF NOT EXISTS mymusic;`" },
            { vi: "`USE mymusic;`", en: "`USE mymusic;`" },
            { vi: "`DROP TABLE IF EXISTS nhacsi;` → `CREATE TABLE …` → `DELETE FROM nhacsi;`", en: "`DROP TABLE IF EXISTS nhacsi;` → `CREATE TABLE …` → `DELETE FROM nhacsi;`" },
            { vi: "`INSERT INTO nhacsi (…) VALUES (1, 'Đỗ Nhuận'), (2, 'Văn Cao'), …;`", en: "`INSERT INTO nhacsi (…) VALUES (1, 'Do Nhuan'), (2, 'Van Cao'), …;` (with accents)" }
          ] },
          { p: { vi: "Tệp thật bao tên CSDL, bảng, trường bằng dấu huyền (backtick), cách viết tên của MySQL. Tệp thật còn có chú thích, thiết đặt ở đầu và cuối.", en: "The real file puts backticks around database, table and field names, which is how MySQL writes names. The real file also has comments and settings at the start and end." } }],
          [{ p: { vi: "**Câu hỏi:** vì sao nên chọn Drop và Delete + insert? Chọn No data thì thiếu gì?", en: "**Question:** why choose Drop and Delete + insert? What is missing with No data?" } },
          { ds: [
            { vi: "Drop xoá CSDL, bảng cũ (có thể đã hỏng) trước khi Create; Delete + insert xoá dữ liệu cũ trước khi chèn: không lỗi “đã tồn tại”, không trùng khoá chính.", en: "Drop removes old (maybe damaged) databases and tables before Create; Delete + insert clears old data before inserting: no already-exists errors and no duplicate keys." },
            { vi: "No data: chỉ có cấu trúc, không có INSERT; phục hồi ra bảng rỗng.", en: "No data: only the structure, no INSERT; restoring gives empty tables." }
          ] }]
        ] }
      ],
      giang: [["After a restore, the database is exactly as it was at backup time.", "Sau khi phục hồi, CSDL đúng như lúc sao lưu."]],
      hoiGV: [["What happens if you restore without Drop while the old table still exists?", "Phục hồi mà không có Drop khi bảng cũ vẫn còn thì sao?", "Lệnh CREATE có thể báo đã tồn tại; INSERT có thể trùng khoá chính hoặc lẫn dữ liệu cũ."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Tệp .sql sao lưu là tệp văn bản chứa các câu lệnh SQL.", en: "A .sql backup is a text file of SQL statements.", dung: true },
          { vi: "Chọn Data là No data thì phục hồi được đủ dữ liệu.", en: "With Data: No data, a restore brings back all the data.", dung: false, giai: { vi: "Chỉ có cấu trúc, bảng sẽ rỗng.", en: "Only the structure; the tables will be empty." } },
          { vi: "Sao lưu trong HeidiSQL dùng lệnh Export database as SQL.", en: "In HeidiSQL, backup uses Export database as SQL.", dung: true },
          { vi: "Quên đánh dấu một bảng thì HeidiSQL vẫn tự sao lưu bảng đó.", en: "If you forget to tick a table, HeidiSQL still backs it up.", dung: false, giai: { vi: "Bảng đó sẽ không có trong tệp.", en: "That table will not be in the file." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Phục hồi CSDL", en: "Period 2 · 3. Restoring a database" },
      tieu: { vi: "Nhiệm vụ 2: phục hồi mymusic từ tệp sao lưu", en: "Task 2: restore mymusic from the backup" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "**Tập tin** (File) → **Load SQL file…**", en: "**File** → **Load SQL file…**" },
            { vi: "Chọn tệp mymusic.sql → Open: các câu lệnh nạp vào thẻ Truy vấn.", en: "Choose mymusic.sql → Open: the statements load into the Query tab." },
            { vi: "Nháy ► hoặc **F9** để chạy toàn bộ.", en: "Click ► or press **F9** to run them all." },
            { vi: "Nhấn **F5** làm mới; kiểm tra: `SELECT COUNT(*) FROM banthuam;` → 9.", en: "Press **F5** to refresh; check: `SELECT COUNT(*) FROM banthuam;` → 9." }
          ] }],
          [{ p: { vi: "**Thử nghiệm an toàn:** chỉ tạo sự cố khi đã có tệp sao lưu và trên máy thực hành của lớp.", en: "**Safe testing:** only make an incident after you have a backup, and only on the lab computer." } },
          { ds: [
            { vi: "Mở tệp kiểm tra có đủ CREATE TABLE, INSERT của các bảng.", en: "Open the file and check it has CREATE TABLE and INSERT for every table." },
            { vi: "Tạo sự cố: `DELETE FROM banthuam WHERE idBanthuam > 5;`", en: "Make an incident: `DELETE FROM banthuam WHERE idBanthuam > 5;`" },
            { vi: "Một số phiên bản có **Run SQL file…** chạy thẳng tệp lớn.", en: "Some versions have **Run SQL file…** to run a large file directly." }
          ] }]
        ] }
      ],
      giang: [["Never test a restore on a database you have not backed up.", "Đừng bao giờ thử phục hồi trên CSDL chưa sao lưu."]],
      lenh: [["Make the incident, then restore and count the rows.", "Tạo sự cố, rồi phục hồi và đếm số dòng."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: sự cố và phục hồi bảng banthuam (Python + SQLite)", en: "Hands-on: an incident and restoring banthuam (Python + SQLite)" },
      khoi: [
        { so: [
          { vi: "Chương trình sao lưu bảng banthuam (9 dòng), rồi tạo sự cố, rồi phục hồi từ bản sao.", en: "The program backs up banthuam (9 rows), makes an incident, then restores from the copy." },
          { vi: "Gõ một số k: xoá các dòng có idBanthuam > k. Hoặc gõ drop: xoá hẳn bảng.", en: "Type a number k: delete rows with idBanthuam > k. Or type drop: delete the whole table." }
        ] },
        { py: "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ntao = \"CREATE TABLE banthuam (idBanthuam INTEGER PRIMARY KEY, idBannhac INT, idCasi INT)\"\ndb.execute(tao)\ndb.executemany(\"INSERT INTO banthuam (idBannhac, idCasi) VALUES (?, ?)\",\n    [(1, 1), (2, 4), (3, 2), (4, 3), (5, 5), (6, 1), (7, 2), (8, 3), (4, 4)])\n\ndef dem():\n    try:\n        return str(db.execute(\"SELECT COUNT(*) FROM banthuam\").fetchone()[0]) + \" rows\"\n    except sqlite3.Error:\n        return \"no table banthuam!\"\n\n# 1. Back up: DROP, CREATE, DELETE + INSERT\ngia_tri = \", \".join(str(r) for r in db.execute(\"SELECT * FROM banthuam\"))\ntep = \"DROP TABLE IF EXISTS banthuam;\\n\" + tao + \";\\nDELETE FROM banthuam;\\nINSERT INTO banthuam VALUES \" + gia_tri + \";\"\nprint(\"1. Backup made:\", dem())\n\n# 2. Incident\nsu_co = input(\"Incident: \").strip().lower()\nif su_co == \"drop\":\n    db.execute(\"DROP TABLE banthuam\")\nelif su_co.isdigit():\n    db.execute(\"DELETE FROM banthuam WHERE idBanthuam > ?\", (int(su_co),))\nelse:\n    print(\"Type a number or drop.\")\nprint(\"2. After the incident:\", dem())\n\n# 3. Restore: run the statements in the backup file\ndb.executescript(tep)\nprint(\"3. After restoring:\", dem())", vao: "5" },
        { hoi: { cau: { vi: "Gõ drop. Vì sao phục hồi vẫn thành công?", en: "Type drop. Why does the restore still work?" }, chon: [{ vi: "Vì tệp sao lưu có lệnh CREATE TABLE tạo lại bảng", en: "Because the backup has CREATE TABLE, which rebuilds the table" }, { vi: "Vì SQLite tự nhớ bảng", en: "Because SQLite remembers the table" }, { vi: "Vì bảng không bị xoá thật", en: "Because the table was not really deleted" }], dung: 0, giai: { vi: "Tệp có cả cấu trúc (CREATE) lẫn dữ liệu (INSERT).", en: "The file has both the structure (CREATE) and the data (INSERT)." } } }
      ],
      giang: [["Whatever happens in step 2, step 3 brings back nine rows.", "Bước 2 có ra sao thì bước 3 cũng đưa lại chín dòng."]],
      lenh: [["Try 5, 0 and drop.", "Thử 5, 0 và drop."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Lỗi thường gặp · Mở rộng", en: "Period 2 · Common errors · Extension" },
      tieu: { vi: "Lỗi thường gặp và sao lưu bằng dòng lệnh", en: "Common errors and command-line backup" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lỗi", en: "Mistake" }, { vi: "Hậu quả / cách tránh", en: "Result / how to avoid it" }],
          hang: [
            [{ vi: "Phục hồi từ bản sao cũ (có Drop)", en: "Restoring an old backup (with Drop)" }, { vi: "Mất các thay đổi sau lần sao lưu; sao lưu thường xuyên, đặt tên tệp có ngày", en: "Changes after that backup are lost; back up often and date the file names" }],
            [{ vi: "Cất bản sao ngay trên ổ đĩa máy chủ", en: "Keeping the copy on the server's disk" }, { vi: "Hỏng ổ là mất cả hai; cất thêm một bản nơi khác", en: "A failed disk loses both; keep another copy elsewhere" }],
            [{ vi: "Chạy xong mà cây bên trái không đổi", en: "Nothing changes in the tree after running" }, { vi: "Nhấn F5 để làm mới", en: "Press F5 to refresh" }]
          ] } },
        { p: { vi: "**Mở rộng (SGK không nêu):** `mysqldump -u root -p --databases mymusic > mymusic.sql` sao lưu; `mysql -u root -p < mymusic.sql` phục hồi; tiện để đặt lịch sao lưu tự động.", en: "**Extension (not in the textbook):** `mysqldump -u root -p --databases mymusic > mymusic.sql` backs up; `mysql -u root -p < mymusic.sql` restores; useful for scheduled automatic backups." } }
      ],
      giang: [["Name the file with the date, for example mymusic_2026-12-11.sql.", "Đặt tên tệp có ngày, ví dụ mymusic_2026-12-11.sql."]],
      hoiGV: [["Where would you keep the second copy of the school's database?", "Em sẽ cất bản sao thứ hai của CSDL nhà trường ở đâu?", "Ổ đĩa khác, USB cất ở phòng khác, máy khác hoặc dịch vụ lưu trữ trực tuyến có bảo mật."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Sao lưu riêng bảng banthuam; di chuyển CSDL", en: "Backing up banthuam alone; moving a database" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:** sao lưu và phục hồi riêng bảng banthuam.", en: "**Practice:** back up and restore only banthuam." } },
          { so: [
            { vi: "Export: chỉ đánh dấu banthuam; Database(s) **bỏ Drop**; Table(s): Drop, Create; Data: Delete + insert; tệp banthuam.sql.", en: "Export: tick only banthuam; Database(s): **untick Drop**; Table(s): Drop, Create; Data: Delete + insert; file banthuam.sql." },
            { vi: "Xoá các dòng idBanthuam > 5 → còn 5 dòng.", en: "Delete rows with idBanthuam > 5 → 5 rows left." },
            { vi: "Chọn mymusic, Load SQL file, F9, F5 → đủ 9 dòng; các bảng khác không đổi.", en: "Select mymusic, Load SQL file, F9, F5 → 9 rows; other tables unchanged." }
          ] },
          { p: { vi: "Không bảng nào tham chiếu tới banthuam nên xoá, tạo lại bảng này không vướng khoá ngoài.", en: "No table refers to banthuam, so dropping and recreating it breaks no foreign key." } }],
          [{ p: { vi: "**Vận dụng:** di chuyển CSDL sang máy khác.", en: "**Application:** moving a database to another computer." } },
          { so: [
            { vi: "Máy cũ: Export database as SQL, đủ các bảng, Create, Data: Insert hoặc Delete + insert.", en: "Old computer: Export database as SQL, all tables, Create, Data: Insert or Delete + insert." },
            { vi: "Chép tệp .sql bằng USB, mạng nội bộ, thư điện tử hoặc lưu trữ trực tuyến.", en: "Copy the .sql file by USB, local network, email or cloud storage." },
            { vi: "Máy mới: cài MySQL, HeidiSQL; Load SQL file, F9, F5; kiểm tra.", en: "New computer: install MySQL and HeidiSQL; Load SQL file, F9, F5; check." }
          ] },
          { p: { vi: "Tệp sao lưu chứa toàn bộ dữ liệu ở dạng đọc được: giữ kín, không gửi cho người không có trách nhiệm.", en: "A backup holds all the data in readable form: keep it private and never send it to people who should not have it." } }]
        ] }
      ],
      giang: [["Why do we untick Drop for the database in the practice task?", "Vì sao ở bài luyện tập phải bỏ Drop của CSDL?"]],
      hoiGV: [["What would happen if Drop for the database stayed ticked?", "Nếu vẫn để Drop cho CSDL thì sao?", "Khi phục hồi, cả CSDL mymusic bị xoá và chỉ tạo lại bảng banthuam: mất các bảng khác."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Nhờ AI gợi ý kế hoạch sao lưu", en: "Asking AI for a backup plan" },
      khoi: [
        { ds: [
          { vi: "Mô tả CSDL (dữ liệu gì, thay đổi bao lâu một lần, quan trọng thế nào), nhờ AI gợi ý lịch sao lưu.", en: "Describe the database (what data, how often it changes, how important it is) and ask AI for a backup schedule." },
          { vi: "Không dán dữ liệu thật, nhất là dữ liệu cá nhân, vào AI.", en: "Never paste real data, especially personal data, into AI." }
        ] },
        { hoi: { cau: { vi: "Bạn định gửi tệp sao lưu CSDL học sinh cho AI “kiểm tra giúp”. Em khuyên gì?", en: "A friend wants to send the student database backup to AI to check it. What do you advise?" }, chon: [{ vi: "Gửi đi, AI giữ bí mật", en: "Send it, AI keeps secrets" }, { vi: "Không gửi: tệp chứa dữ liệu cá nhân; chỉ mô tả cấu trúc", en: "Do not send it: it holds personal data; describe only the structure" }, { vi: "Gửi một nửa", en: "Send half of it" }], dung: 1, giai: { vi: "Bảo vệ dữ liệu cá nhân là trách nhiệm của người quản lí CSDL.", en: "Protecting personal data is the database manager's duty." } } }
      ],
      giang: [["AI can help plan, but your data stays with you.", "AI giúp lập kế hoạch, nhưng dữ liệu phải ở lại với em."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Lệnh nào phục hồi CSDL trong HeidiSQL?", en: "Which command restores a database in HeidiSQL?" }, dap: { vi: "Tập tin → Load SQL file…, rồi chạy F9.", en: "File → Load SQL file…, then run with F9." } },
          { cau: { vi: "Tuỳ chọn nào ghi tất cả vào một tệp?", en: "Which option writes everything to one file?" }, chon: [{ vi: "Delete + insert", en: "Delete + insert" }, { vi: "Single .sql file", en: "Single .sql file" }, { vi: "No data", en: "No data" }], dung: 1, dap: { vi: "Single .sql file.", en: "Single .sql file." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Vì sao nên đặt tên tệp sao lưu có ngày?", en: "Why put the date in a backup file name?" }, dap: { vi: "Biết bản nào mới nhất, tránh phục hồi nhầm bản cũ.", en: "To know which copy is newest and avoid restoring an old one." } },
          { cau: { vi: "Sau khi phục hồi, cây bên trái chưa đổi. Làm gì?", en: "After restoring, the tree has not changed. What do you do?" }, dap: { vi: "Nhấn F5 để làm mới.", en: "Press F5 to refresh." } },
          { cau: { vi: "Nêu một cách di chuyển tệp .sql sang máy khác.", en: "Name one way to move a .sql file to another computer." }, dap: { vi: "USB, mạng nội bộ, thư điện tử, lưu trữ trực tuyến.", en: "USB, local network, email or cloud storage." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "DUMP", hang: [
          { dap: "DROP", vt: 0, goiY: { vi: "Tuỳ chọn xoá bảng cũ trước khi tạo lại.", en: "The option that removes old tables before creating them." } },
          { dap: "USB", vt: 0, goiY: { vi: "Thiết bị nhỏ để mang tệp sao lưu sang máy khác.", en: "A small device to carry a backup to another computer." } },
          { dap: "MYSQLDUMP", vt: 0, goiY: { vi: "Chương trình dòng lệnh sao lưu của MySQL (mở rộng).", en: "MySQL's command-line backup program (extension)." } },
          { dap: "EXPORT", vt: 2, goiY: { vi: "… database as SQL: lệnh sao lưu trong HeidiSQL.", en: "… database as SQL: the backup command in HeidiSQL." } }
        ], loiKet: { vi: "DUMP – bản kết xuất toàn bộ CSDL ra tệp, chính là bản sao lưu.", en: "DUMP – a full export of a database to a file, that is, a backup." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Sao lưu: chọn CSDL → Các công cụ → Export database as SQL → chọn bảng, tuỳ chọn Drop/Create, Data, Output, Filename → Export.", en: "Back up: select the database → Tools → Export database as SQL → choose tables, Drop/Create, Data, Output, Filename → Export." },
          { vi: "Phục hồi: Tập tin → Load SQL file… → chọn tệp → F9 → F5.", en: "Restore: File → Load SQL file… → choose the file → F9 → F5." },
          { vi: "Sao lưu thường xuyên, cất bản sao nơi an toàn; tệp sao lưu cũng dùng để chuyển CSDL sang máy khác.", en: "Back up regularly and keep copies somewhere safe; a backup also moves a database to another computer." }
        ] },
        { so: [
          { vi: "Nộp tệp mymusic.sql của em (theo hướng dẫn của thầy).", en: "Hand in your mymusic.sql (as your teacher says)." },
          { vi: "Hoàn thành Worksheet 24; ôn tập Chủ đề 6.", en: "Finish Worksheet 24; review Topic 6." },
          { vi: "Chuẩn bị Bài 25. Phần mềm chỉnh sửa ảnh.", en: "Prepare for Lesson 25. Photo editing software." }
        ] }
      ],
      giang: [["That completes Topic 6. Well done.", "Vậy là xong Chủ đề 6. Các em làm tốt lắm."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 25. Phần mềm chỉnh sửa ảnh.", en: "See you in Lesson 25. Photo editing software." } }],
      giang: [["Thank you, everyone. Next topic: editing photos.", "Cảm ơn cả lớp. Chủ đề tiếp theo: chỉnh sửa ảnh."]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Where should we keep the backup copies?", "Nên cất bản sao lưu ở đâu?", "Away from the main computer, for example on a USB stick or in the cloud."]]}, "7": {"t": [["backup", "/ˈbækʌp/", "sao lưu"], ["restore", "/rɪˈstɔː/", "khôi phục"]]}, "8": {"l": [["Open the Tools menu and choose Export database as SQL.", "Mở menu Tools, chọn Export database as SQL."]]}, "10": {"g": [["A backup file is plain text, so we can read it in Notepad.", "Tệp sao lưu là văn bản thường nên đọc được bằng Notepad."]], "q": [["What does DROP TABLE IF EXISTS do?", "DROP TABLE IF EXISTS làm gì?", "It deletes the old table before creating it again."]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]]}, "12": {"l": [["Load the file, then press F9 to run it.", "Nạp tệp rồi nhấn F9 để chạy."]]}, "14": {"g": [["Put the date in the file name, for example mymusic_2026-12-18.sql.", "Ghi ngày vào tên tệp, ví dụ mymusic_2026-12-18.sql."]], "t": [["incident", "/ˈɪnsɪdənt/", "sự cố"]]}, "15": {"l": [["Back up only banthuam this time.", "Lần này chỉ sao lưu bảng banthuam."]]}, "16": {"m": "Nhấn mạnh: không dán dữ liệu thật, nhất là thông tin cá nhân, vào AI. Mời HS nói lại quy tắc này bằng tiếng Anh."}, "19": {"l": [["Copy your backup file to your USB stick.", "Chép tệp sao lưu vào USB của em."]], "m": "Gọi 2–3 HS nói các bước sao lưu bằng câu tiếng Anh ngắn: First…, then…, finally…"}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
