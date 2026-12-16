/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 19. Thực hành tạo lập cơ sở dữ liệu và các bảng · 2 tiết (90 phút) · Chủ đề 6
   Nguồn: SGK Tin học 11 KNTT, trang 91–94 (qua trang tóm tắt tin-hoc/tin11-bai19.html). Chưa đối chiếu với tệp PowerPoint Bài 19 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: tên mục trong HeidiSQL (Tạo mới, Create new index, Lưu) theo phiên bản cài ở phòng máy; bộ mã utf8mb4_general_ci theo bài giảng trên lớp;
   slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI) là mở rộng. Hai chương trình Python là mô phỏng tự soạn (bộ mã, nút Lưu của HeidiSQL), không phải HeidiSQL thật.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai19/. */
window.BAI_GIANG = {
  ma: "tin11-bai19",
  tieuDe: { vi: "Bài 19. Thực hành tạo lập cơ sở dữ liệu và các bảng", en: "Lesson 19. Practice: creating a database and its tables" },
  tomTat: "../tin-hoc/tin11-bai19.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Phòng máy đã cài MySQL và HeidiSQL; ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "A computer lab with MySQL and HeidiSQL installed; TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Phiếu từ vựng và Worksheet 19 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 19 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Thiết kế bốn bảng của CSDL âm nhạc ở Bài 18.", en: "The four-table design of the music database from Lesson 18." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, tên mục tiếng Anh trên HeidiSQL và một phần Worksheet 19 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên các nút. Lớp khá: Mức 3 – HS đọc to từng bước thao tác bằng tiếng Anh khi làm mẫu. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, the English menu names in HeidiSQL and part of Worksheet 19 in English. New classes: Level 1 – only the word list and the button names. Stronger classes: Level 3 – Ss read each step aloud in English while they demonstrate. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 19 và giao diện HeidiSQL; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "collation", am: "/kəˈleɪʃn/", nghia: "kiểu đối chiếu (quy tắc so sánh, sắp xếp chữ)", cau: "We choose the collation utf8mb4_general_ci." },
        { tu: "character set", am: "/ˈkærəktə set/", nghia: "bộ mã kí tự", cau: "The character set utf8mb4 stores Vietnamese letters correctly." },
        { tu: "column", am: "/ˈkɒləm/", nghia: "cột (trường của bảng)", cau: "Click Add to add a new column." },
        { tu: "field", am: "/fiːld/", nghia: "trường", cau: "The table nhacsi has two fields." },
        { tu: "length", am: "/leŋθ/", nghia: "độ dài", cau: "The length of tenNhacsi is 255." },
        { tu: "index", am: "/ˈɪndeks/", nghia: "chỉ mục", cau: "Right-click the field and choose Create new index." },
        { tu: "NULL", am: "/nʌl/", nghia: "giá trị rỗng (trống)", cau: "A primary key cannot be NULL." },
        { tu: "save", am: "/seɪv/", nghia: "lưu", cau: "Click Save to create the table." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả thao tác", en: "Describing steps" }, mau: ["First, right-click the session and choose Create new.", "Then type the name mymusic and click OK."] },
          { chucNang: { vi: "Mô tả trường", en: "Describing a field" }, mau: ["idNhacsi is an INT with AUTO_INCREMENT.", "tenNhacsi is a VARCHAR with length 255."] },
          { chucNang: { vi: "Giải thích lỗi", en: "Explaining an error" }, mau: ["The table was not created because I did not click Save.", "MySQL shows an error because the auto-increment field is not a key."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên mục trong HeidiSQL, đọc kết quả hai chương trình mô phỏng và khi kể lại các bước tạo bảng casi.", en: "Ss use English when they read the HeidiSQL menus, read the output of the two simulations and retell the steps for making the table casi." }
      },
      c4: {
        content: { vi: "Tạo CSDL (tên, bộ mã utf8mb4); tạo bảng: tên, trường, kiểu dữ liệu, thuộc tính, khoá chính (PRIMARY), khoá cấm trùng lặp (UNIQUE), lưu.", en: "Creating a database (name, utf8mb4); creating a table: name, fields, data types, options, the primary key (PRIMARY), unique keys (UNIQUE), saving." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả thao tác, mô tả trường và giải thích lỗi.", en: "Use the frames in b) to describe steps and fields and explain errors." },
        cognition: { vi: "Liên hệ thiết kế (Bài 18) với thao tác; dự đoán và sửa lỗi khi tạo bảng.", en: "Link the design (Lesson 18) to the steps; predict and fix errors when making tables." },
        culture: { vi: "Giữ đúng chữ tiếng Việt có dấu trong dữ liệu; làm việc cẩn thận, có thứ tự.", en: "Keep Vietnamese letters correct in data; work carefully and in order." }
      },
      phieu: {
        tomTat: [
          "To create a database in HeidiSQL, right-click the session, choose Create new, then Database, type the name and choose the collation utf8mb4_general_ci.",
          "To create a table, right-click the database, choose Create new, then Table, type the table name and click Add for each field.",
          "For each field, choose the data type, the length (for VARCHAR), whether NULL is allowed and the default (AUTO_INCREMENT for the primary key).",
          "Right-click the key field, choose Create new index, then PRIMARY (or UNIQUE), and finally click Save."
        ],
        viDu: {
          de: "Describe how to declare the fields of the table casi(idCasi, tenCasi).",
          buoc: [
            "Step 1 – Click Add; name idCasi, type INT, do not tick Allow NULL, default AUTO_INCREMENT.",
            "Step 2 – Click Add; name tenCasi, type VARCHAR, length 255, do not tick Allow NULL.",
            "Step 3 – Right-click idCasi, choose Create new index, then PRIMARY, and click Save."
          ]
        },
        cau: [
          { loai: "chon", de: "Which collation stores Vietnamese letters correctly?", chon: ["latin1_swedish_ci", "utf8mb4_general_ci", "ascii_general_ci", "binary"], dung: 1, dap: "B. utf8mb4_general_ci." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["collation", "kiểu đối chiếu"], ["index", "chỉ mục"], ["length", "độ dài"], ["save", "lưu"]], dap: "1 – kiểu đối chiếu; 2 – chỉ mục; 3 – độ dài; 4 – lưu." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "We create bannhac before nhacsi.", dung: false }, { en: "An AUTO_INCREMENT field must be a key.", dung: true }, { en: "The table is created as soon as we add the fields.", dung: false }, { en: "UNIQUE is chosen in the same menu as PRIMARY.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "In utf8mb4, the letter a uses 1 byte and the letter ă uses 2 bytes. How many bytes does the name Văn use?", dap: "V (1) + ă (2) + n (1) = 4 bytes." },
          { loai: "giaiThich", de: "Explain in English why we create nhacsi and casi in this lesson but bannhac and banthuam in Lesson 20.", dap: "bannhac and banthuam have foreign keys that reference nhacsi and casi, so the referenced tables must exist first." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 19; giao diện HeidiSQL."
      },
      danhGia: {
        vatLi: [
          { vi: "Tạo được CSDL mymusic với bộ mã utf8mb4.", en: "Creates the database mymusic with utf8mb4." },
          { vi: "Tạo được bảng nhacsi, casi với đúng trường, kiểu dữ liệu và khoá chính.", en: "Creates nhacsi and casi with the right fields, data types and primary keys." },
          { vi: "Khai báo được khoá cấm trùng lặp; nhận ra và sửa lỗi thường gặp.", en: "Declares a unique key; spots and fixes common errors." }
        ],
        ngonNgu: [
          { vi: "Dùng first, then, finally để kể các bước.", en: "Uses first, then and finally to tell the steps." },
          { vi: "Dùng đúng collation, column, index, NULL.", en: "Uses collation, column, index and NULL correctly." }
        ],
        exit: [
          { vi: "Viết câu CREATE TABLE cho bảng tinh(idTinh, tenTinh) có UNIQUE cho tenTinh.", en: "Write CREATE TABLE for tinh(idTinh, tenTinh) with UNIQUE on tenTinh." },
          { vi: "Vì sao phải nháy Lưu?", en: "Why must we click Save?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: từ thiết kế đến máy tính", en: "Warm-up: from the design to the computer" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; sắp xếp các việc cần làm.", en: "Know the objectives; meet the key words; put the jobs in order." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Thứ tự công việc của nhóm; kết quả ghép thẻ.", en: "The groups' order of jobs; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["How do we put the Lesson 18 design into the computer?", "Làm sao đưa thiết kế ở Bài 18 vào máy tính?"]] },
          thucHien: { vi: "Nhóm sắp xếp các việc; chơi ghép thẻ.", en: "Groups order the jobs; they play the matching game.", noi: [["Which table comes first?", "Bảng nào làm trước?"]] },
          baoCao: { vi: "Nhóm nêu thứ tự.", en: "Groups share their order.", noi: [["First we connect, then we create the database.", "Trước hết kết nối, rồi tạo CSDL."]] },
          ketLuan: { vi: "GV chốt: kết nối → tạo CSDL → tạo bảng không có khoá ngoài trước.", en: "T concludes: connect → create the database → create tables without foreign keys first.", noi: [["Tables without foreign keys come first.", "Bảng không có khoá ngoài làm trước."]] }
        } },
      { ten: { vi: "Tạo CSDL mymusic và khai báo bảng nhacsi", en: "Creating mymusic and declaring nhacsi" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Tạo được CSDL với bộ mã utf8mb4; khai báo được tên bảng, các trường, kiểu dữ liệu.", en: "Create a database with utf8mb4; declare the table name, fields and data types." },
        noiDung: { vi: "Nhiệm vụ; các bước tạo CSDL; chương trình mô phỏng bộ mã; các bước khai báo bảng; Đúng/Sai.", en: "The task; steps to create the database; the character-set simulation; steps to declare the table; true/false." },
        sanPham: { vi: "CSDL mymusic trên máy; bảng nhacsi đang khai báo; kết quả chương trình.", en: "mymusic on each computer; nhacsi being declared; the program output." },
        toChuc: {
          chuyenGiao: { vi: "GV giao nhiệm vụ (slide 7), làm mẫu tạo CSDL (slide 8), giao chạy chương trình (slide 9), làm mẫu khai báo trường (slide 10).", en: "T sets the task (slide 7), demonstrates creating the database (slide 8), sets the program (slide 9) and demonstrates declaring fields (slide 10).", noi: [["Watch the collation box.", "Chú ý ô kiểu đối chiếu."]] },
          thucHien: { vi: "HS làm theo trên máy; chạy chương trình với tên có dấu.", en: "Ss follow on their computers; they run the program with accented names.", noi: [["Type a name with Vietnamese letters.", "Gõ một tên có dấu tiếng Việt."]] },
          baoCao: { vi: "Một HS làm lại trên máy GV; cả lớp chơi Đúng/Sai (slide 11).", en: "One student repeats the steps on the teacher's computer; the class plays true/false (slide 11).", noi: [["Tell us each step in English.", "Kể từng bước bằng tiếng Anh."]] },
          ketLuan: { vi: "GV chốt: utf8mb4 giữ đúng tiếng Việt; trường id kiểu INT tự tăng, tên kiểu VARCHAR(255).", en: "T concludes: utf8mb4 keeps Vietnamese correct; id fields are auto-increment INTs, names are VARCHAR(255).", noi: [["Choose utf8mb4 when you create the database.", "Chọn utf8mb4 ngay khi tạo CSDL."]] }
        } },
      { ten: { vi: "Khai báo khoá, lưu, luyện tập và vận dụng", en: "Keys, saving, practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Khai báo được khoá chính, khoá cấm trùng lặp và lưu bảng; tự tạo bảng casi, CSDL mylist và bảng tinh.", en: "Declare the primary key and unique keys and save the table; make casi, the database mylist and the table tinh on your own." },
        noiDung: { vi: "Các bước khai báo khoá và lưu; chương trình mô phỏng nút Lưu; lỗi thường gặp; luyện tập, vận dụng; AI.", en: "Steps to declare keys and save; the Save simulation; common errors; practice and application; AI." },
        sanPham: { vi: "Bảng nhacsi, casi; CSDL mylist với bảng tinh.", en: "The tables nhacsi and casi; mylist with the table tinh." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu khai báo khoá, lưu (slide 12), giao chạy chương trình (slide 13), nêu lỗi thường gặp (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T demonstrates keys and saving (slide 12), sets the program (slide 13), shows common errors (slide 14), sets practice and application (slide 15) and discusses AI (slide 16).", noi: [["Right-click idNhacsi and choose Create new index.", "Chuột phải vào idNhacsi, chọn Create new index."]] },
          thucHien: { vi: "HS hoàn thành nhacsi, tạo casi, mylist, tinh; thử chương trình với khai báo sai.", en: "Ss finish nhacsi and make casi, mylist and tinh; they try the program with wrong declarations.", noi: [["Remove PK and press Save again.", "Bỏ PK rồi lưu lại."]] },
          baoCao: { vi: "Nhóm chiếu mã CREATE của bảng tinh.", en: "Groups show the CREATE code of tinh.", noi: [["Read your CREATE code.", "Đọc mã CREATE của nhóm."]] },
          ketLuan: { vi: "GV chốt các bước; nhấn mạnh phải nháy Lưu và AUTO_INCREMENT phải là khoá.", en: "T sums up the steps; stresses Save and that AUTO_INCREMENT must be a key.", noi: [["No Save, no table.", "Không lưu thì không có bảng."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ INDEX.", en: "A 6-box game; the INDEX crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá INDEX.", en: "Mystery box answers; the keyword INDEX." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; giữ lại CSDL mymusic; chuẩn bị Bài 20.", en: "Key points; keep the database mymusic; preparing for Lesson 20." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 20 (slide 20).", en: "T comments and asks Ss to prepare Lesson 20 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 6. Thực hành tạo và khai thác cơ sở dữ liệu", en: "Topic 6. Practice: creating and using a database" },
      tieu: { vi: "Bài 19. Thực hành tạo lập cơ sở dữ liệu và các bảng", en: "Lesson 19. Practice: creating a database and its tables" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Last lesson we designed the music database on paper.", "Chào cả lớp. Bài trước ta thiết kế CSDL âm nhạc trên giấy."],
        ["Today we build it in HeidiSQL.", "Hôm nay ta dựng nó trong HeidiSQL."]
      ],
      lenh: [["Open your textbooks to page 91 and start HeidiSQL.", "Mở sách trang 91 và khởi động HeidiSQL."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Tạo lập được một CSDL mới bằng HeidiSQL.", en: "Create a new database in HeidiSQL." },
          { vi: "Tạo lập được bảng: khai báo các trường, kiểu dữ liệu, khoá chính và khoá cấm trùng lặp.", en: "Create a table: declare its fields, data types, primary key and unique keys." }
        ] }
      ],
      giang: [["Two jobs today: a database, then its tables.", "Hai việc hôm nay: một CSDL, rồi các bảng của nó."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Dùng phần mềm quản trị CSDL; chọn bộ mã để giữ đúng chữ tiếng Việt.", en: "Use a database tool; choose a character set that keeps Vietnamese letters correct." }],
            [{ vi: "AI", en: "AI" }, { vi: "So sánh câu CREATE TABLE do AI viết với mã HeidiSQL sinh ra.", en: "Compare a CREATE TABLE written by AI with the code HeidiSQL makes." }]
          ] } }
      ],
      giang: [["The menus in HeidiSQL are in English, so today's words are very practical.", "Các mục trên HeidiSQL bằng tiếng Anh nên từ vựng hôm nay rất thiết thực."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["collation", "/kəˈleɪʃn/", "kiểu đối chiếu"],
            ["character set", "/ˈkærəktə set/", "bộ mã kí tự"],
            ["column", "/ˈkɒləm/", "cột (trường)"],
            ["field", "/fiːld/", "trường"],
            ["length", "/leŋθ/", "độ dài"],
            ["index", "/ˈɪndeks/", "chỉ mục"],
            ["NULL", "/nʌl/", "giá trị rỗng"],
            ["save", "/seɪv/", "lưu"]
          ] } }
      ],
      tu: [["collation", "/kəˈleɪʃn/", "kiểu đối chiếu"], ["column", "/ˈkɒləm/", "cột"]],
      giang: [["Column: the n is silent, KOL-um.", "Column: chữ n câm."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Đưa thiết kế vào máy tính", en: "Putting the design into the computer" },
      khoi: [
        { p: { vi: "Ở Bài 18, em đã thiết kế CSDL âm nhạc gồm nhacsi, casi, bannhac, banthuam. Để đưa thiết kế đó vào máy bằng HeidiSQL, cần làm những việc gì, theo thứ tự nào?", en: "In Lesson 18 you designed the music database: nhacsi, casi, bannhac, banthuam. To put it into the computer with HeidiSQL, what must we do, and in what order?" } },
        { so: [
          { vi: "Kết nối HeidiSQL với máy chủ MySQL (Bài 17).", en: "Connect HeidiSQL to the MySQL server (Lesson 17)." },
          { vi: "Tạo CSDL: đặt tên, chọn bộ mã kí tự.", en: "Create the database: name it and choose the character set." },
          { vi: "Tạo các bảng không có khoá ngoài: nhacsi, casi (Bài 19).", en: "Create the tables without foreign keys: nhacsi, casi (Lesson 19)." },
          { vi: "Tạo các bảng có khoá ngoài: bannhac, banthuam (Bài 20).", en: "Create the tables with foreign keys: bannhac, banthuam (Lesson 20)." }
        ] }
      ],
      giang: [["A foreign key points to a table, so that table must exist first.", "Khoá ngoài chỉ tới một bảng, nên bảng đó phải có trước."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["collation", "kiểu đối chiếu"],
          ["column", "cột"],
          ["length", "độ dài"],
          ["index", "chỉ mục"],
          ["NULL", "giá trị rỗng"],
          ["save", "lưu"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Nhiệm vụ", en: "Period 1 · 1. The task" },
      tieu: { vi: "Tạo CSDL mymusic và bảng nhacsi", en: "Creating mymusic and the table nhacsi" },
      khoi: [
        { p: { vi: "Tạo lập CSDL mới tên **mymusic**; khởi tạo bảng `nhacsi(idNhacsi, tenNhacsi)`: idNhacsi INT, AUTO_INCREMENT, khoá chính; tenNhacsi VARCHAR(255).", en: "Create a new database called **mymusic**; create the table `nhacsi(idNhacsi, tenNhacsi)`: idNhacsi INT, AUTO_INCREMENT, primary key; tenNhacsi VARCHAR(255)." } },
        { bang: {
          dau: [{ vi: "Phần việc", en: "Job" }, { vi: "Nội dung", en: "What to do" }],
          hang: [
            [{ vi: "1. Tạo CSDL mymusic", en: "1. Create mymusic" }, { vi: "Tạo CSDL mới, đặt tên, chọn bộ mã kí tự", en: "Create a new database, name it, choose the character set" }],
            [{ vi: "2a. Khai báo bảng", en: "2a. Declare the table" }, { vi: "Tên bảng, các trường, kiểu dữ liệu, thuộc tính", en: "Table name, fields, data types, options" }],
            [{ vi: "2b. Khai báo khoá chính", en: "2b. Declare the primary key" }, { vi: "Chọn trường làm khoá chính (PRIMARY)", en: "Choose the key field (PRIMARY)" }],
            [{ vi: "2c. Lưu", en: "2c. Save" }, { vi: "Nháy Lưu để HeidiSQL tạo bảng", en: "Click Save so HeidiSQL creates the table" }]
          ] } }
      ],
      giang: [["Four jobs. Do them in order and check after each one.", "Bốn việc. Làm theo thứ tự và kiểm tra sau mỗi việc."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · a) Tạo lập CSDL", en: "Period 1 · a) Creating the database" },
      tieu: { vi: "Tạo CSDL mymusic trong HeidiSQL", en: "Creating mymusic in HeidiSQL" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Chuột phải vào phiên kết nối (ví dụ Unnamed), chọn **Tạo mới** (Create new).", en: "Right-click the session (for example Unnamed) and choose **Create new**." },
            { vi: "Chọn **Cơ sở dữ liệu** (Database).", en: "Choose **Database**." },
            { vi: "Nhập tên mymusic; ở ô **Collation** chọn utf8mb4_general_ci.", en: "Type the name mymusic; in **Collation** choose utf8mb4_general_ci." },
            { vi: "Nháy **OK**. mymusic hiện ở danh sách bên trái.", en: "Click **OK**. mymusic appears in the list on the left." }
          ] },
          { ds: [
            { vi: "`CREATE DATABASE mymusic`", en: "`CREATE DATABASE mymusic`" },
            { vi: "`  CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;`", en: "`  CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;`" }
          ] }],
          [{ hinh: "tin11-bai19/tin11-h19-1.svg", alt: "Tạo CSDL mymusic trong HeidiSQL", chu: { vi: "Minh hoạ: tạo CSDL mymusic (sơ đồ giản lược)", en: "Illustration: creating mymusic (simplified)" } }]
        ] },
        { p: { vi: "utf8mb4: Unicode tối đa 4 byte mỗi kí tự; _ci: so sánh không phân biệt chữ hoa, chữ thường.", en: "utf8mb4: Unicode, up to 4 bytes per character; _ci: comparisons ignore upper and lower case." } }
      ],
      giang: [["HeidiSQL writes this SQL for you; you can see it in the log at the bottom.", "HeidiSQL viết câu SQL này giúp em; xem ở vùng nhật kí phía dưới."]],
      hoiGV: [["What does ci mean?", "ci nghĩa là gì?", "Case insensitive: không phân biệt chữ hoa, chữ thường."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: vì sao phải chọn utf8mb4? (Python)", en: "Hands-on: why choose utf8mb4? (Python)" },
      khoi: [
        { so: [
          { vi: "Gõ một tên có dấu tiếng Việt.", en: "Type a name with Vietnamese letters." },
          { vi: "Chương trình cho biết mỗi chữ chiếm mấy byte trong utf8mb4, rồi thử lưu bằng bộ mã cũ latin1.", en: "The program shows how many bytes each letter uses in utf8mb4, then tries to store it in the old character set latin1." }
        ] },
        { py: "ten = input(\"Name: \").strip()\ntong = 0\nfor chu in ten:\n    so_byte = len(chu.encode(\"utf-8\"))\n    tong += so_byte\n    if so_byte > 1:\n        print(\" \", chu, \"->\", so_byte, \"bytes\")\nprint(\"utf8mb4: stored correctly,\", tong, \"bytes:\", ten)\n\nlatin1 = ten.encode(\"latin-1\", errors=\"replace\").decode(\"latin-1\")\nif latin1 == ten:\n    print(\"latin1: also fine (no special letters)\")\nelse:\n    print(\"latin1:\", latin1, \"<- letters lost, they became ?\")", vao: "Nguyễn Tài Tuệ" },
        { hoi: { cau: { vi: "Tạo CSDL với bộ mã latin1 thì tên “Đỗ Nhuận” lưu thành gì?", en: "If the database uses latin1, how is the name Do Nhuan (with accents) stored?" }, chon: [{ vi: "Đúng như gõ", en: "Exactly as typed" }, { vi: "Một số chữ biến thành dấu ?", en: "Some letters turn into ?" }, { vi: "Không lưu được gì", en: "Nothing is stored" }], dung: 1, giai: { vi: "latin1 không có Đ, ỗ, ậ nên chúng thành ?. Chọn utf8mb4 ngay khi tạo CSDL.", en: "latin1 has no letters like these, so they become ?. Choose utf8mb4 when you create the database." } } }
      ],
      giang: [["Some Vietnamese letters need two or three bytes. latin1 cannot store them.", "Một số chữ tiếng Việt cần 2–3 byte. latin1 không lưu được."]],
      lenh: [["Try your own full name.", "Thử họ tên của em."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · b) Khai báo bảng nhacsi", en: "Period 1 · b) Declaring nhacsi" },
      tieu: { vi: "Tên bảng, các trường và kiểu dữ liệu", en: "Table name, fields and data types" },
      khoi: [
        { so: [
          { vi: "Chuột phải vào mymusic → **Tạo mới** → **Bảng** (Table).", en: "Right-click mymusic → **Create new** → **Table**." },
          { vi: "Ở thẻ Bảng, nhập tên nhacsi vào ô **Tên**.", en: "On the Table tab, type nhacsi in **Name**." },
          { vi: "Ở phần Các cột, nháy **Thêm** (Add) cho mỗi trường; nhập tên, kiểu, thuộc tính.", en: "Under Columns, click **Add** for each field; type the name, type and options." }
        ] },
        { bang: {
          dau: [{ vi: "Tên trường", en: "Field" }, { vi: "Kiểu", en: "Type" }, { vi: "Độ dài", en: "Length" }, { vi: "Cho phép NULL", en: "Allow NULL" }, { vi: "Mặc định", en: "Default" }],
          hang: [
            ["idNhacsi", "INT", "—", { vi: "không đánh dấu", en: "not ticked" }, "AUTO_INCREMENT"],
            ["tenNhacsi", "VARCHAR", "255", { vi: "không đánh dấu", en: "not ticked" }, { vi: "(không)", en: "(none)" }]
          ] } }
      ],
      giang: [["Untick Allow NULL: every composer must have an id and a name.", "Bỏ chọn Cho phép NULL: nhạc sĩ nào cũng phải có mã và tên."]],
      hoiGV: [["Why does VARCHAR need a length and INT does not?", "Vì sao VARCHAR cần độ dài còn INT thì không?", "INT có kích thước cố định; VARCHAR cần giới hạn số kí tự tối đa."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Muốn tạo CSDL, chuột phải vào phiên kết nối.", en: "To create a database, right-click the session.", dung: true },
          { vi: "Nên đặt tên bảng là “nhạc sĩ”.", en: "We should name the table with accents and a space.", dung: false, giai: { vi: "Dùng tên không dấu, không khoảng trắng: nhacsi.", en: "Use a name without accents or spaces: nhacsi." } },
          { vi: "Bảng bannhac được tạo trước bảng nhacsi.", en: "bannhac is created before nhacsi.", dung: false, giai: { vi: "bannhac có khoá ngoài tới nhacsi nên tạo sau (Bài 20).", en: "bannhac has a foreign key to nhacsi, so it comes later (Lesson 20)." } },
          { vi: "Trường tenNhacsi có kiểu VARCHAR, độ dài 255.", en: "tenNhacsi is a VARCHAR with length 255.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · Khai báo khoá và lưu", en: "Period 2 · Keys and saving" },
      tieu: { vi: "Khai báo khoá chính, khoá cấm trùng lặp và lưu bảng", en: "Declaring the primary key and unique keys, then saving" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Chuột phải vào idNhacsi → **Create new index** → **PRIMARY**. Bên tên trường hiện chìa khoá.", en: "Right-click idNhacsi → **Create new index** → **PRIMARY**. A key icon appears next to the field." },
            { vi: "Khoá cấm trùng lặp: làm như trên nhưng chọn **UNIQUE**.", en: "A unique key: do the same but choose **UNIQUE**." },
            { vi: "Nháy **Lưu** (Save). nhacsi hiện trong mymusic.", en: "Click **Save**. nhacsi appears in mymusic." }
          ] },
          { ds: [
            { vi: "`CREATE TABLE nhacsi (`", en: "`CREATE TABLE nhacsi (`" },
            { vi: "`  idNhacsi INT NOT NULL AUTO_INCREMENT,`", en: "`  idNhacsi INT NOT NULL AUTO_INCREMENT,`" },
            { vi: "`  tenNhacsi VARCHAR(255) NOT NULL,`", en: "`  tenNhacsi VARCHAR(255) NOT NULL,`" },
            { vi: "`  PRIMARY KEY (idNhacsi));`", en: "`  PRIMARY KEY (idNhacsi));`" }
          ] }],
          [{ hinh: "tin11-bai19/tin11-h19-2.svg", alt: "Khai báo bảng nhacsi và khoá chính trong HeidiSQL", chu: { vi: "Minh hoạ: khai báo bảng nhacsi và khoá chính (sơ đồ giản lược)", en: "Illustration: declaring nhacsi and its primary key (simplified)" } }]
        ] }
      ],
      giang: [["The CREATE code tab shows the SQL HeidiSQL writes.", "Thẻ mã CREATE cho thấy câu SQL HeidiSQL viết."]],
      lenh: [["Declare the key and click Save.", "Khai báo khoá rồi nháy Lưu."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: mô phỏng nút Lưu của HeidiSQL (Python)", en: "Hands-on: a simulation of the HeidiSQL Save button (Python)" },
      khoi: [
        { so: [
          { vi: "Dòng 1: tên bảng. Mỗi dòng sau: tên trường, kiểu, độ dài (nếu là VARCHAR), thêm AI nếu tự tăng, PK nếu khoá chính, UQ nếu cấm trùng.", en: "Line 1: the table name. Each next line: field name, type, length (for VARCHAR), plus AI for auto-increment, PK for primary key, UQ for unique." },
          { vi: "Chương trình kiểm tra như khi nháy Lưu: đúng thì in câu CREATE TABLE, sai thì báo lỗi. Thử bỏ PK ở dòng idCasi.", en: "The program checks like the Save button: if all is right it prints CREATE TABLE, otherwise an error. Try removing PK from the idCasi line." }
        ] },
        { py: "import re\nten_bang = input(\"Table name: \").strip()\ntruong, loi = [], []\nwhile True:\n    try:\n        dong = input(\"Field: \").split()\n    except EOFError:\n        break\n    if not dong:\n        break\n    truong.append(dong)\n\nmau = re.compile(r\"^[A-Za-z_][A-Za-z0-9_]*$\")\nif not mau.match(ten_bang):\n    loi.append(\"table name must have no accents or spaces\")\ncau, khoa, cam = [], [], []\nfor t in truong:\n    ten, kieu = t[0], t[1].upper()\n    tuy = [x.upper() for x in t[2:]]\n    if not mau.match(ten):\n        loi.append(\"field name \" + ten + \" must have no accents or spaces\")\n    if kieu == \"VARCHAR\":\n        if not tuy or not tuy[0].isdigit():\n            loi.append(\"VARCHAR field \" + ten + \" needs a length\")\n            continue\n        kieu = \"VARCHAR(\" + tuy[0] + \")\"\n    elif kieu not in (\"INT\", \"DATE\", \"FLOAT\", \"TEXT\"):\n        loi.append(\"unknown type for \" + ten)\n    them = \" AUTO_INCREMENT\" if \"AI\" in tuy else \"\"\n    if \"PK\" in tuy: khoa.append(ten)\n    if \"UQ\" in tuy: cam.append(ten)\n    if them and \"PK\" not in tuy:\n        loi.append(\"AUTO_INCREMENT field \" + ten + \" must be a key\")\n    cau.append(\"  \" + ten + \" \" + kieu + \" NOT NULL\" + them)\nif not khoa:\n    loi.append(\"no PRIMARY key declared\")\n\nif loi:\n    for l in loi:\n        print(\"Error:\", l)\n    print(\"Save failed - the table was not created.\")\nelse:\n    cau.append(\"  PRIMARY KEY (\" + \", \".join(khoa) + \")\")\n    if cam:\n        cau.append(\"  UNIQUE (\" + \", \".join(cam) + \")\")\n    print(\"Saved. CREATE code:\")\n    print(\"CREATE TABLE \" + ten_bang + \" (\")\n    print(\",\\n\".join(cau))\n    print(\");\")", vao: "casi\nidCasi INT AI PK\ntenCasi VARCHAR 255" },
        { hoi: { cau: { vi: "Bỏ PK ở dòng idCasi rồi chạy lại. Kết quả?", en: "Remove PK from the idCasi line and run again. What happens?" }, chon: [{ vi: "Lưu được bình thường", en: "It saves normally" }, { vi: "Báo lỗi: trường tự tăng phải là khoá, chưa có khoá chính", en: "Errors: the auto-increment field must be a key, and there is no primary key" }, { vi: "Tự đổi tên bảng", en: "The table is renamed" }], dung: 1, giai: { vi: "Giống MySQL: trường AUTO_INCREMENT phải là một khoá.", en: "Like MySQL: an AUTO_INCREMENT field must be a key." } } }
      ],
      giang: [["This program is only a simulation, but its rules are the same as in MySQL.", "Chương trình chỉ là mô phỏng, nhưng quy tắc giống MySQL."]],
      lenh: [["Try a wrong table name, then a VARCHAR without length.", "Thử tên bảng sai, rồi VARCHAR thiếu độ dài."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Lỗi thường gặp", en: "Period 2 · Common errors" },
      tieu: { vi: "Lỗi thường gặp và cách sửa", en: "Common errors and fixes" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lỗi", en: "Error" }, { vi: "Hậu quả", en: "Result" }, { vi: "Cách sửa", en: "Fix" }],
          hang: [
            [{ vi: "Quên nháy Lưu", en: "Forgetting Save" }, { vi: "Bảng chưa được tạo", en: "The table is not created" }, { vi: "Nháy Lưu; HeidiSQL cũng hỏi khi chuyển việc", en: "Click Save; HeidiSQL also asks when you leave" }],
            [{ vi: "AUTO_INCREMENT cho trường chưa là khoá", en: "AUTO_INCREMENT on a non-key field" }, { vi: "MySQL báo lỗi khi lưu", en: "MySQL shows an error on Save" }, { vi: "Khai báo PRIMARY cho idNhacsi rồi lưu lại", en: "Declare PRIMARY on idNhacsi and save again" }],
            [{ vi: "Bộ mã latin1", en: "Character set latin1" }, { vi: "Chữ có dấu thành ?", en: "Accented letters become ?" }, { vi: "Chọn utf8mb4 khi tạo CSDL", en: "Choose utf8mb4 when creating the database" }],
            [{ vi: "Tên có dấu, khoảng trắng", en: "Names with accents or spaces" }, { vi: "Dễ lỗi khi viết truy vấn", en: "Queries break easily" }, { vi: "Dùng nhacsi, tenNhacsi", en: "Use nhacsi, tenNhacsi" }]
          ] } }
      ],
      giang: [["Read the error message: it usually tells you what to fix.", "Đọc thông báo lỗi: nó thường cho biết cần sửa gì."]],
      hoiGV: [["Which error loses Vietnamese letters?", "Lỗi nào làm mất chữ tiếng Việt?", "Chọn bộ mã không phải Unicode như latin1."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Tạo bảng casi; tạo CSDL mylist và bảng tinh", en: "Making casi; making mylist and the table tinh" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:** tạo bảng casi như thiết kế ở Bài 18.", en: "**Practice:** create the table casi from the Lesson 18 design." } },
          { so: [
            { vi: "Chuột phải mymusic → Tạo mới → Bảng; tên casi.", en: "Right-click mymusic → Create new → Table; name casi." },
            { vi: "Thêm idCasi: INT, AUTO_INCREMENT; tenCasi: VARCHAR 255.", en: "Add idCasi: INT, AUTO_INCREMENT; tenCasi: VARCHAR 255." },
            { vi: "Chuột phải idCasi → Create new index → PRIMARY → Lưu.", en: "Right-click idCasi → Create new index → PRIMARY → Save." }
          ] }],
          [{ p: { vi: "**Vận dụng:** tạo CSDL mylist (utf8mb4) và bảng tinh.", en: "**Application:** create the database mylist (utf8mb4) and the table tinh." } },
          { ds: [
            { vi: "`CREATE TABLE tinh (`", en: "`CREATE TABLE tinh (`" },
            { vi: "`  idTinh INT NOT NULL AUTO_INCREMENT,`", en: "`  idTinh INT NOT NULL AUTO_INCREMENT,`" },
            { vi: "`  tenTinh VARCHAR(255) NOT NULL,`", en: "`  tenTinh VARCHAR(255) NOT NULL,`" },
            { vi: "`  PRIMARY KEY (idTinh), UNIQUE (tenTinh));`", en: "`  PRIMARY KEY (idTinh), UNIQUE (tenTinh));`" },
            { vi: "Tên tỉnh không trùng nhau nên đặt UNIQUE cho tenTinh. Bảng huyện (có khoá ngoài) để sang Bài 20.", en: "Province names do not repeat, so tenTinh is UNIQUE. The district table (with a foreign key) waits for Lesson 20." }
          ] }]
        ] }
      ],
      giang: [["Same steps, new table. Check your CREATE code when you finish.", "Các bước như cũ, bảng mới. Làm xong kiểm tra mã CREATE."]],
      hoiGV: [["Why is tenTinh UNIQUE but tenNhacsi is not?", "Vì sao tenTinh cấm trùng còn tenNhacsi thì không?", "Không có hai tỉnh trùng tên, còn hai nhạc sĩ có thể trùng tên."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI viết câu CREATE TABLE giúp em?", en: "Can AI write CREATE TABLE for you?" },
      khoi: [
        { ds: [
          { vi: "Có thể yêu cầu AI: “Viết câu lệnh MySQL tạo bảng casi(idCasi, tenCasi), idCasi tự tăng là khoá chính”.", en: "You can ask AI: “Write the MySQL statement that creates casi(idCasi, tenCasi), with idCasi as an auto-increment primary key”." },
          { vi: "So sánh với thẻ mã CREATE trong HeidiSQL: tên trường, kiểu, độ dài, NOT NULL, khoá có giống không?", en: "Compare it with the CREATE code tab in HeidiSQL: are the names, types, lengths, NOT NULL and keys the same?" }
        ] },
        { hoi: { cau: { vi: "AI trả về `idCasi SERIAL` thay vì `INT AUTO_INCREMENT`. Em làm gì?", en: "AI returns `idCasi SERIAL` instead of `INT AUTO_INCREMENT`. What do you do?" }, chon: [{ vi: "Chép nguyên vào bài", en: "Copy it as it is" }, { vi: "Tra cứu SERIAL nghĩa là gì, viết lại theo thiết kế của lớp", en: "Look up what SERIAL means and rewrite it to match the class design" }, { vi: "Bỏ khoá chính", en: "Remove the primary key" }], dung: 1, giai: { vi: "AI có thể dùng cách viết khác; em cần hiểu và giữ đúng thiết kế đã thống nhất.", en: "AI may use another style; you must understand it and keep the agreed design." } } }
      ],
      giang: [["AI can write SQL fast, but you check it against your design.", "AI viết SQL nhanh, nhưng em đối chiếu với thiết kế của mình."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Muốn tạo CSDL mới, chuột phải vào đâu và chọn mục nào?", en: "To create a new database, what do you right-click and choose?" }, dap: { vi: "Chuột phải vào phiên kết nối → Tạo mới → Cơ sở dữ liệu.", en: "Right-click the session → Create new → Database." } },
          { cau: { vi: "Chọn bộ mã nào để lưu đúng tiếng Việt?", en: "Which character set keeps Vietnamese correct?" }, chon: [{ vi: "latin1", en: "latin1" }, { vi: "utf8mb4", en: "utf8mb4" }, { vi: "ascii", en: "ascii" }], dung: 1, dap: { vi: "utf8mb4.", en: "utf8mb4." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Nút nào thêm một trường vào bảng?", en: "Which button adds a field to the table?" }, dap: { vi: "Nút Thêm (Add) ở phần Các cột.", en: "The Add button under Columns." } },
          { cau: { vi: "Khai báo khoá cấm trùng lặp chọn mục nào thay cho PRIMARY?", en: "Which option do you choose for a unique key instead of PRIMARY?" }, dap: { vi: "UNIQUE.", en: "UNIQUE." } },
          { cau: { vi: "Khai báo xong trường và khoá, phải làm gì để bảng được tạo?", en: "After declaring fields and keys, what must you do to create the table?" }, dap: { vi: "Nháy Lưu (Save).", en: "Click Save." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "INDEX", hang: [
          { dap: "UNIQUE", vt: 2, goiY: { vi: "Khoá cấm trùng lặp.", en: "The key that stops repeated values." } },
          { dap: "NULL", vt: 0, goiY: { vi: "Giá trị rỗng; khoá chính không được nhận giá trị này.", en: "The empty value; a primary key cannot be this." } },
          { dap: "DATABASE", vt: 0, goiY: { vi: "Tạo mới → … để tạo CSDL.", en: "Create new → … to make a new database." } },
          { dap: "CREATE", vt: 2, goiY: { vi: "Từ đầu tiên của câu lệnh tạo bảng.", en: "The first word of the statement that makes a table." } },
          { dap: "TEXT", vt: 2, goiY: { vi: "Kiểu dữ liệu cho văn bản dài.", en: "The data type for long text." } }
        ], loiKet: { vi: "INDEX – chỉ mục: Create new index → PRIMARY hoặc UNIQUE.", en: "INDEX – Create new index → PRIMARY or UNIQUE." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Tạo CSDL: chuột phải phiên kết nối → Tạo mới → Cơ sở dữ liệu → tên, bộ mã utf8mb4 → OK.", en: "Create a database: right-click the session → Create new → Database → name, utf8mb4 → OK." },
          { vi: "Tạo bảng: chuột phải CSDL → Tạo mới → Bảng → tên → Thêm các trường → Create new index → PRIMARY (hoặc UNIQUE) → Lưu.", en: "Create a table: right-click the database → Create new → Table → name → Add fields → Create new index → PRIMARY (or UNIQUE) → Save." },
          { vi: "Tạo bảng không có khoá ngoài trước.", en: "Create tables without foreign keys first." }
        ] },
        { so: [
          { vi: "Giữ lại CSDL mymusic (nhacsi, casi) trên máy để dùng ở Bài 20.", en: "Keep the database mymusic (nhacsi, casi) for Lesson 20." },
          { vi: "Hoàn thành Worksheet 19.", en: "Finish Worksheet 19." },
          { vi: "Chuẩn bị Bài 20. Thực hành tạo lập các bảng có khoá ngoài.", en: "Prepare for Lesson 20. Practice: creating tables with foreign keys." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 20. Thực hành tạo lập các bảng có khoá ngoài.", en: "See you in Lesson 20. Practice: creating tables with foreign keys." } }],
      giang: [["Thank you, everyone. Next time: bannhac and banthuam with foreign keys.", "Cảm ơn cả lớp. Lần sau: bannhac và banthuam có khoá ngoài."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Which software will we use to create the database?", "Ta dùng phần mềm nào để tạo CSDL?", "HeidiSQL connected to MySQL."]]}, "7": {"l": [["Create a database called mymusic.", "Tạo CSDL tên mymusic."]]}, "8": {"g": [["Right-click the session, choose Create new, then Database.", "Nháy phải phiên làm việc, chọn Create new, rồi Database."]], "t": [["session", "/ˈseʃn/", "phiên làm việc"]]}, "9": {"g": [["utf8mb4 stores Vietnamese letters and emoji correctly.", "utf8mb4 lưu đúng chữ tiếng Việt và biểu tượng cảm xúc."]], "t": [["collation", "/kəˈleɪʃn/", "bảng mã sắp xếp"]]}, "10": {"l": [["Add the fields and choose a data type for each.", "Thêm các trường và chọn kiểu dữ liệu cho từng trường."]], "t": [["INT", "/ɪnt/", "số nguyên"], ["VARCHAR", "/ˈvɑːkɑː/", "chuỗi độ dài thay đổi"]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"q": [["Why must tenNhacsi be a unique key?", "Vì sao tenNhacsi cần là khoá duy nhất?", "So the same composer is not entered twice (tránh nhập trùng)."]], "t": [["index", "/ˈɪndeks/", "chỉ mục"]]}, "13": {"m": "Cho HS cố tình bỏ khoá chính để chương trình báo lỗi, giống khi bấm Save trong HeidiSQL."}, "14": {"q": [["You forgot to tick AUTO_INCREMENT. What happens?", "Quên đánh dấu AUTO_INCREMENT thì sao?", "You must type the id yourself each time (phải tự gõ mã)."]]}, "15": {"l": [["Create the table casi on your own.", "Tự tạo bảng casi."]]}, "16": {"m": "Cho HS so câu lệnh AI viết với bảng đã tạo trong HeidiSQL, tìm chỗ khác nhau."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["Which character set should we use for Vietnamese names?", "Nên dùng bảng mã nào cho tên tiếng Việt?", "utf8mb4"]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
