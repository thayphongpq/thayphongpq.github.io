/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 20. Thực hành tạo lập các bảng có khoá ngoài · 2 tiết (90 phút) · Chủ đề 6
   Nguồn: SGK Tin học 11 KNTT, Chủ đề 6 và dữ liệu theo bài giảng của thầy (qua trang tóm tắt tin-hoc/tin11-bai20.html). Chưa đối chiếu với tệp PowerPoint Bài 20 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: tên thẻ, cột trong HeidiSQL (Foreign keys, Columns, Reference table, Foreign columns) theo phiên bản ở phòng máy; slide 3 chưa ghi mã năng lực số và AI theo PPCT;
   slide 16 (AI) là mở rộng; ví dụ bảng huyện giữ theo SGK, có ghi chú chính quyền hai cấp từ 01/7/2025. Hai chương trình Python là mô phỏng tự soạn.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai20/. */
window.BAI_GIANG = {
  ma: "tin11-bai20",
  tieuDe: { vi: "Bài 20. Thực hành tạo lập các bảng có khoá ngoài", en: "Lesson 20. Practice: creating tables with foreign keys" },
  tomTat: "../tin-hoc/tin11-bai20.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Phòng máy có MySQL, HeidiSQL và CSDL mymusic (bảng nhacsi, casi) từ Bài 19; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A computer lab with MySQL, HeidiSQL and the database mymusic (nhacsi, casi) from Lesson 19; TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 20 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 20 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn Bài 18 (thiết kế bốn bảng) và Bài 19 (tạo bảng trong HeidiSQL).", en: "Review Lesson 18 (the four-table design) and Lesson 19 (making tables in HeidiSQL)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, tên thẻ và cột tiếng Anh trên HeidiSQL, một phần Worksheet 20. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên ba cột của thẻ Foreign keys. Lớp khá: Mức 3 – HS đọc to câu CREATE TABLE và giải thích bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, the English tab and column names in HeidiSQL and part of Worksheet 20. New classes: Level 1 – only the word list and the three column names on the Foreign keys tab. Stronger classes: Level 3 – Ss read CREATE TABLE aloud and explain it in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 20 và giao diện HeidiSQL; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "foreign key", am: "/ˈfɒrən kiː/", nghia: "khoá ngoài", cau: "idNhacsi is a foreign key in bannhac." },
        { tu: "reference table", am: "/ˈrefrəns ˈteɪbl/", nghia: "bảng tham chiếu", cau: "The reference table of idNhacsi is nhacsi." },
        { tu: "constraint", am: "/kənˈstreɪnt/", nghia: "ràng buộc", cau: "FK_nhacsi is the name of the constraint." },
        { tu: "restrict", am: "/rɪˈstrɪkt/", nghia: "ngăn chặn, hạn chế", cau: "RESTRICT stops us deleting a composer who still has songs." },
        { tu: "match", am: "/mætʃ/", nghia: "khớp, trùng khớp", cau: "The foreign key type must match the referenced type." },
        { tu: "order", am: "/ˈɔːdə/", nghia: "thứ tự", cau: "The order is nhacsi, casi, bannhac, banthuam." },
        { tu: "link", am: "/lɪŋk/", nghia: "liên kết", cau: "A foreign key links two tables." },
        { tu: "delete", am: "/dɪˈliːt/", nghia: "xoá", cau: "We cannot delete composer 2 because songs refer to him." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả khoá ngoài", en: "Describing a foreign key" }, mau: ["idNhacsi in bannhac references idNhacsi in nhacsi.", "banthuam has two foreign keys."] },
          { chucNang: { vi: "Nêu thứ tự và lí do", en: "Giving an order and a reason" }, mau: ["We must create nhacsi before bannhac because bannhac refers to it.", "The referenced table must exist first."] },
          { chucNang: { vi: "Mô tả thao tác", en: "Describing steps" }, mau: ["On the Foreign keys tab, click Add.", "In Reference table, choose nhacsi."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc kết quả hai chương trình mô phỏng (thứ tự tạo bảng, RESTRICT) và khi trình bày bảng banthuam, huyen.", en: "Ss use English when they read the output of the two simulations (table order, RESTRICT) and present the tables banthuam and huyen." }
      },
      c4: {
        content: { vi: "Thứ tự tạo bảng; khai báo khoá chính, UNIQUE cho cặp trường, khoá ngoài ở thẻ Foreign keys; cùng kiểu dữ liệu; RESTRICT.", en: "The order of creating tables; declaring the primary key, UNIQUE on a pair of fields and foreign keys on the Foreign keys tab; matching types; RESTRICT." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả khoá ngoài, nêu thứ tự và mô tả thao tác.", en: "Use the frames in b) to describe foreign keys, give the order and describe steps." },
        cognition: { vi: "Suy luận thứ tự tạo bảng từ các quan hệ tham chiếu; dự đoán tác dụng của RESTRICT; phát hiện lỗi khai báo.", en: "Work out the order from the references; predict what RESTRICT does; find mistakes in declarations." },
        culture: { vi: "Âm nhạc Việt Nam trong dữ liệu ví dụ; cập nhật thực tế chính quyền địa phương hai cấp.", en: "Vietnamese music in the sample data; the real change to two levels of local government." }
      },
      phieu: {
        tomTat: [
          "A table with a foreign key can only be created after the table it references, so the order is nhacsi, casi, then bannhac, then banthuam.",
          "A foreign key field must have the same data type as the referenced field (INT here) and must not use AUTO_INCREMENT.",
          "In HeidiSQL, PRIMARY and UNIQUE keys use Create new index; a foreign key is declared on the Foreign keys tab with Columns, Reference table and Foreign columns.",
          "The default RESTRICT stops us changing or deleting a row that other rows still reference."
        ],
        viDu: {
          de: "Declare the foreign key of bannhac on the Foreign keys tab.",
          buoc: [
            "Step 1 – Open the Foreign keys tab and click Add.",
            "Step 2 – Columns: idNhacsi; Reference table: nhacsi; Foreign columns: idNhacsi.",
            "Step 3 – Leave On UPDATE and On DELETE as RESTRICT, then click Save."
          ]
        },
        cau: [
          { loai: "chon", de: "Which table must exist before banthuam?", chon: ["Only nhacsi", "bannhac and casi", "Only banthuam", "No table"], dung: 1, dap: "B. bannhac and casi (its two foreign keys reference them)." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["constraint", "ràng buộc"], ["restrict", "ngăn chặn"], ["match", "khớp"], ["link", "liên kết"]], dap: "1 – ràng buộc; 2 – ngăn chặn; 3 – khớp; 4 – liên kết." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "idNhacsi in bannhac can be VARCHAR while idNhacsi in nhacsi is INT.", dung: false }, { en: "A foreign key should not use AUTO_INCREMENT.", dung: true }, { en: "Columns lists fields of the reference table.", dung: false }, { en: "banthuam has two foreign keys.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "In the sample data, how many songs in bannhac reference composer 2 (Van Cao)?", dap: "Two songs: Truong ca song Lo (2) and Tien ve Ha Noi (6)." },
          { loai: "giaiThich", de: "Explain in English why the unique key of bannhac is the pair (tenBannhac, idNhacsi).", dap: "Two composers may write songs with the same title, but one composer has no two songs with the same title, so only the pair must not repeat." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 20; dữ liệu ví dụ theo bài giảng trên lớp."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu đúng thứ tự tạo bảng và lí do.", en: "States the right order of tables and the reason." },
          { vi: "Tạo được bảng bannhac với khoá chính, UNIQUE cho cặp trường và khoá ngoài.", en: "Creates bannhac with the primary key, UNIQUE on a pair and the foreign key." },
          { vi: "Tạo được bảng banthuam có hai khoá ngoài.", en: "Creates banthuam with two foreign keys." }
        ],
        ngonNgu: [
          { vi: "Dùng references, before, because để giải thích.", en: "Uses references, before and because to explain." },
          { vi: "Dùng đúng foreign key, reference table, constraint, restrict.", en: "Uses foreign key, reference table, constraint and restrict correctly." }
        ],
        exit: [
          { vi: "Ghi ba giá trị Columns, Reference table, Foreign columns cho khoá ngoài idCasi của banthuam.", en: "Write Columns, Reference table and Foreign columns for the foreign key idCasi of banthuam." },
          { vi: "Vì sao idNhacsi của bannhac phải là INT?", en: "Why must idNhacsi in bannhac be INT?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: khai báo khoá ngoài cần gì?", en: "Warm-up: what does a foreign key need?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu được những gì cần khai báo cho khoá ngoài.", en: "Know the objectives; meet the key words; say what a foreign key declaration needs." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ý kiến nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What must we say when we declare a foreign key?", "Khai báo khoá ngoài cần nói rõ những gì?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["Which field? Which table?", "Trường nào? Bảng nào?"]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["The foreign key points to a table and a field.", "Khoá ngoài chỉ tới một bảng và một trường."]] },
          ketLuan: { vi: "GV chốt: trường khoá ngoài, bảng tham chiếu, trường tham chiếu; cùng kiểu; bảng tham chiếu có trước.", en: "T concludes: the foreign key field, the reference table and field; same type; the reference table first.", noi: [["Three things: field, table, field.", "Ba thứ: trường, bảng, trường."]] }
        } },
      { ten: { vi: "Thứ tự tạo bảng và khai báo trường của bannhac", en: "Table order and the fields of bannhac" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Giải thích thứ tự tạo bảng; khai báo các trường của bannhac, gồm trường khoá ngoài idNhacsi.", en: "Explain the order of tables; declare the fields of bannhac, including the foreign key field idNhacsi." },
        noiDung: { vi: "Cấu trúc mymusic; chương trình kiểm tra thứ tự; nhiệm vụ bannhac; Bước 1–2; Đúng/Sai.", en: "The structure of mymusic; the order-check program; the bannhac task; Steps 1–2; true/false." },
        sanPham: { vi: "Thứ tự tạo bảng; bảng bannhac đang khai báo.", en: "The order of tables; bannhac being declared." },
        toChuc: {
          chuyenGiao: { vi: "GV nhắc cấu trúc (slide 7), giao chạy chương trình (slide 8), giao nhiệm vụ (slide 9), làm mẫu Bước 1–2 (slide 10).", en: "T reviews the structure (slide 7), sets the program (slide 8), sets the task (slide 9) and demonstrates Steps 1–2 (slide 10).", noi: [["Can we create banthuam before bannhac?", "Có tạo banthuam trước bannhac được không?"]] },
          thucHien: { vi: "HS thử nhiều thứ tự; khai báo ba trường của bannhac.", en: "Ss try several orders; they declare the three fields of bannhac.", noi: [["Try a wrong order first.", "Thử thứ tự sai trước."]] },
          baoCao: { vi: "HS nêu thứ tự đúng; cả lớp chơi Đúng/Sai (slide 11).", en: "Ss give the right order; the class plays true/false (slide 11).", noi: [["Explain with because.", "Giải thích bằng because."]] },
          ketLuan: { vi: "GV chốt: nhacsi, casi → bannhac → banthuam; idNhacsi kiểu INT, không tự tăng.", en: "T concludes: nhacsi, casi → bannhac → banthuam; idNhacsi is INT, not auto-increment.", noi: [["Same type, no auto-increment.", "Cùng kiểu, không tự tăng."]] }
        } },
      { ten: { vi: "Khai báo khoá, lưu, luyện tập và vận dụng", en: "Keys, saving, practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Khai báo khoá chính, UNIQUE, khoá ngoài và lưu; tạo bảng banthuam, huyen.", en: "Declare the primary key, UNIQUE and the foreign key and save; make banthuam and huyen." },
        noiDung: { vi: "Bước 3–4; chương trình mô phỏng RESTRICT; lỗi thường gặp; luyện tập, vận dụng; AI.", en: "Steps 3–4; the RESTRICT simulation; common errors; practice and application; AI." },
        sanPham: { vi: "Bảng bannhac, banthuam; bảng huyen trong mylist.", en: "The tables bannhac and banthuam; huyen in mylist." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu khai báo khoá (slide 12), giao chạy chương trình (slide 13), nêu lỗi thường gặp (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T demonstrates the keys (slide 12), sets the program (slide 13), shows common errors (slide 14), sets practice and application (slide 15) and discusses AI (slide 16).", noi: [["Hold Ctrl and click both fields.", "Giữ Ctrl và nháy cả hai trường."]] },
          thucHien: { vi: "HS hoàn thành bannhac, tạo banthuam, huyen; thử xoá nhạc sĩ trong chương trình.", en: "Ss finish bannhac and make banthuam and huyen; they try deleting composers in the program.", noi: [["Try deleting composer 2, then composer 5.", "Thử xoá nhạc sĩ 2, rồi nhạc sĩ 5."]] },
          baoCao: { vi: "Nhóm chiếu thẻ Foreign keys của banthuam.", en: "Groups show the Foreign keys tab of banthuam.", noi: [["Read your two foreign keys.", "Đọc hai khoá ngoài của nhóm."]] },
          ketLuan: { vi: "GV chốt các bước; nhấn mạnh Columns là trường bảng đang tạo, Foreign columns là trường bảng tham chiếu.", en: "T sums up; stresses that Columns are fields of this table and Foreign columns are fields of the reference table.", noi: [["Columns here, Foreign columns there.", "Columns ở đây, Foreign columns ở bảng kia."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ LINKS.", en: "A 6-box game; the LINKS crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá LINKS.", en: "Mystery box answers; the keyword LINKS." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; giữ CSDL mymusic đủ bốn bảng; chuẩn bị Bài 21.", en: "Key points; keep mymusic with all four tables; preparing for Lesson 21." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 21 (slide 20).", en: "T comments and asks Ss to prepare Lesson 21 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 6. Thực hành tạo và khai thác cơ sở dữ liệu", en: "Topic 6. Practice: creating and using a database" },
      tieu: { vi: "Bài 20. Thực hành tạo lập các bảng có khoá ngoài", en: "Lesson 20. Practice: creating tables with foreign keys" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. We already have nhacsi and casi in mymusic.", "Chào cả lớp. CSDL mymusic đã có nhacsi và casi."],
        ["Today we add the two tables that link them: bannhac and banthuam.", "Hôm nay ta thêm hai bảng liên kết chúng: bannhac và banthuam."]
      ],
      lenh: [["Start HeidiSQL and open mymusic.", "Khởi động HeidiSQL và mở mymusic."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Tạo mới được bảng có khoá ngoài trong HeidiSQL.", en: "Create a table with a foreign key in HeidiSQL." },
          { vi: "Khai báo được khoá chính, khoá chống trùng lặp (UNIQUE) và khoá ngoài (FOREIGN KEY).", en: "Declare the primary key, a unique key (UNIQUE) and a foreign key (FOREIGN KEY)." },
          { vi: "Hiểu vì sao trường khoá ngoài phải cùng kiểu với trường được tham chiếu.", en: "Understand why a foreign key must have the same type as the referenced field." }
        ] }
      ],
      giang: [["Foreign keys are what turn separate tables into one database.", "Khoá ngoài biến các bảng rời thành một CSDL."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Tạo liên kết giữa các bảng; hiểu ràng buộc bảo vệ dữ liệu.", en: "Link tables; understand how constraints protect data." }],
            [{ vi: "AI", en: "AI" }, { vi: "Nhờ AI giải thích một thông báo lỗi khoá ngoài, rồi tự kiểm tra.", en: "Ask AI to explain a foreign key error, then check it yourself." }]
          ] } }
      ],
      giang: [["A constraint is a rule the database guards for us.", "Ràng buộc là quy tắc mà CSDL canh giữ thay ta."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["foreign key", "/ˈfɒrən kiː/", "khoá ngoài"],
            ["reference table", "/ˈrefrəns ˈteɪbl/", "bảng tham chiếu"],
            ["constraint", "/kənˈstreɪnt/", "ràng buộc"],
            ["restrict", "/rɪˈstrɪkt/", "ngăn chặn, hạn chế"],
            ["match", "/mætʃ/", "khớp"],
            ["order", "/ˈɔːdə/", "thứ tự"],
            ["link", "/lɪŋk/", "liên kết"],
            ["delete", "/dɪˈliːt/", "xoá"]
          ] } }
      ],
      tu: [["constraint", "/kənˈstreɪnt/", "ràng buộc"], ["restrict", "/rɪˈstrɪkt/", "ngăn chặn"]],
      giang: [["Constraint: con-STRAINT. Restrict: re-STRICT.", "Constraint và restrict đều nhấn âm sau."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Khai báo khoá ngoài cần gì?", en: "What does a foreign key need?" },
      khoi: [
        { p: { vi: "Khoá ngoài liên kết dữ liệu giữa các bảng. Khi tạo một bảng có khoá ngoài, ngoài tên bảng, trường, kiểu dữ liệu, khoá chính, cần khai báo thêm gì?", en: "Foreign keys link data between tables. When we create a table with a foreign key, what do we declare besides the name, fields, types and primary key?" } },
        { ds: [
          { vi: "Trường nào của bảng đang tạo là khoá ngoài.", en: "Which field of this table is the foreign key." },
          { vi: "Nó tham chiếu tới bảng nào, trường nào (thường là khoá chính bảng đó).", en: "Which table and field it references (usually that table's primary key)." },
          { vi: "Hai trường cùng kiểu dữ liệu; bảng tham chiếu phải có sẵn.", en: "Both fields have the same type; the reference table must already exist." }
        ] }
      ],
      giang: [["In HeidiSQL this is done on the Foreign keys tab.", "Trong HeidiSQL việc này làm ở thẻ Foreign keys."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["foreign key", "khoá ngoài"],
          ["reference table", "bảng tham chiếu"],
          ["constraint", "ràng buộc"],
          ["restrict", "ngăn chặn"],
          ["order", "thứ tự"],
          ["delete", "xoá"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Cấu trúc CSDL mymusic", en: "Period 1 · 1. The structure of mymusic" },
      tieu: { vi: "Bốn bảng và các quan hệ tham chiếu", en: "Four tables and their references" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Bảng", en: "Table" }, { vi: "Khoá chính", en: "Primary key" }, { vi: "Khoá ngoài", en: "Foreign key" }],
            hang: [
              ["nhacsi", "idNhacsi", { vi: "không có", en: "none" }],
              ["casi", "idCasi", { vi: "không có", en: "none" }],
              ["bannhac", "idBannhac", "idNhacsi → nhacsi(idNhacsi)"],
              ["banthuam", "idBanthuam", "idBannhac → bannhac; idCasi → casi"]
            ] } },
          { p: { vi: "Thứ tự tạo: nhacsi, casi → bannhac → banthuam (bảng được tham chiếu phải có trước).", en: "Order: nhacsi, casi → bannhac → banthuam (referenced tables come first)." } }],
          [{ hinh: "tin11-bai20/tin11-h20-1.svg", alt: "Sơ đồ các bảng của CSDL mymusic và quan hệ tham chiếu", chu: { vi: "Minh hoạ: các bảng và quan hệ tham chiếu", en: "Illustration: the tables and their references" } }]
        ] }
      ],
      giang: [["Follow the arrows backwards: a table can be created only after the tables it points to.", "Đi ngược mũi tên: một bảng chỉ tạo được sau các bảng nó chỉ tới."]],
      hoiGV: [["Can we create banthuam before bannhac?", "Tạo banthuam trước bannhac được không?", "Không: khoá ngoài idBannhac cần chọn bảng bannhac có sẵn."]]
    },
    /* 8 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: kiểm tra thứ tự tạo bảng (Python)", en: "Hands-on: checking the order of tables (Python)" },
      khoi: [
        { so: [
          { vi: "Gõ thứ tự tạo bốn bảng, cách nhau bởi dấu cách.", en: "Type an order for the four tables, separated by spaces." },
          { vi: "Chương trình “tạo” từng bảng; bảng nào tham chiếu tới bảng chưa có thì báo lỗi.", en: "The program “creates” each table; if a table references a table that does not exist yet, it reports an error." }
        ] },
        { py: "tham_chieu = {\n    \"nhacsi\": [], \"casi\": [],\n    \"bannhac\": [\"nhacsi\"],\n    \"banthuam\": [\"bannhac\", \"casi\"],\n}\nthu_tu = input(\"Order: \").split()\nda_co, loi = [], 0\nfor bang in thu_tu:\n    if bang not in tham_chieu:\n        print(\"?\", bang, \"is not in mymusic\")\n        loi += 1\n        continue\n    thieu = [b for b in tham_chieu[bang] if b not in da_co]\n    if thieu:\n        print(\"Error:\", bang, \"references\", \", \".join(thieu), \"- not created yet\")\n        loi += 1\n    else:\n        da_co.append(bang)\n        print(\"Created\", bang)\nif loi == 0 and len(da_co) == 4:\n    print(\"Good order! All four tables created.\")", vao: "banthuam bannhac nhacsi casi" },
        { hoi: { cau: { vi: "Thứ tự nào dưới đây đúng?", en: "Which order is correct?" }, chon: [{ vi: "bannhac nhacsi casi banthuam", en: "bannhac nhacsi casi banthuam" }, { vi: "casi nhacsi bannhac banthuam", en: "casi nhacsi bannhac banthuam" }, { vi: "nhacsi bannhac banthuam casi", en: "nhacsi bannhac banthuam casi" }], dung: 1, giai: { vi: "casi, nhacsi đều có trước bannhac; bannhac, casi có trước banthuam.", en: "casi and nhacsi come before bannhac; bannhac and casi come before banthuam." } } }
      ],
      giang: [["There is more than one good order. nhacsi and casi can swap places.", "Có nhiều thứ tự đúng. nhacsi và casi đổi chỗ được."]],
      lenh: [["Try the wrong order first, then fix it.", "Thử thứ tự sai trước, rồi sửa."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Nhiệm vụ", en: "Period 1 · 2. The task" },
      tieu: { vi: "Tạo lập bảng bannhac", en: "Creating the table bannhac" },
      khoi: [
        { p: { vi: "`bannhac(idBannhac, tenBannhac, idNhacsi)`", en: "`bannhac(idBannhac, tenBannhac, idNhacsi)`" } },
        { bang: {
          dau: [{ vi: "Yêu cầu", en: "Requirement" }, { vi: "Khai báo", en: "Declaration" }],
          hang: [
            [{ vi: "Khoá chính", en: "Primary key" }, "idBannhac (INT, AUTO_INCREMENT)"],
            [{ vi: "Khoá chống trùng lặp", en: "Unique key" }, { vi: "cặp tenBannhac – idNhacsi", en: "the pair tenBannhac – idNhacsi" }],
            [{ vi: "Khoá ngoài", en: "Foreign key" }, "idNhacsi → nhacsi(idNhacsi)"],
            [{ vi: "Kiểu khác", en: "Other types" }, "tenBannhac VARCHAR(255); idNhacsi INT"]
          ] } },
        { p: { vi: "Bốn bước: (1) khai báo idBannhac, tenBannhac; (2) khai báo trường khoá ngoài idNhacsi; (3) khai báo các khoá; (4) lưu.", en: "Four steps: (1) declare idBannhac and tenBannhac; (2) declare the foreign key field idNhacsi; (3) declare the keys; (4) save." } }
      ],
      giang: [["Two composers may use the same title, so only the pair is unique.", "Hai nhạc sĩ có thể trùng tên bài, nên chỉ cặp là cấm trùng."]],
      hoiGV: [["Which requirement is new compared with Lesson 19?", "Yêu cầu nào mới so với Bài 19?", "Khoá ngoài idNhacsi và UNIQUE cho một cặp trường."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · Bước 1–2", en: "Period 1 · Steps 1–2" },
      tieu: { vi: "Khai báo các trường, gồm trường khoá ngoài", en: "Declaring the fields, including the foreign key field" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Chuột phải mymusic → Tạo mới → Table; tên bannhac.", en: "Right-click mymusic → Create new → Table; name bannhac." },
            { vi: "Thêm mới: idBannhac, INT, mặc định AUTO_INCREMENT.", en: "Add: idBannhac, INT, default AUTO_INCREMENT." },
            { vi: "Thêm mới: tenBannhac, VARCHAR, độ dài 255.", en: "Add: tenBannhac, VARCHAR, length 255." },
            { vi: "Thêm mới: idNhacsi, **INT** như idNhacsi của nhacsi, **không** tự tăng.", en: "Add: idNhacsi, **INT** like idNhacsi in nhacsi, **no** auto-increment." }
          ] }],
          [{ bang: {
            dau: ["idBannhac", "tenBannhac", "idNhacsi"],
            hang: [["1", "Du kích sông Thao", "1"], ["2", "Trường ca sông Lô", "2"], ["3", "Tình ca", "3"], ["4", "Xa khơi", "4"], ["5", "Việt Nam quê hương tôi", "1"], ["6", "Tiến về Hà Nội", "2"]]
          } },
          { p: { vi: "Dữ liệu sẽ nhập ở Bài 22. Bài 6 có idNhacsi = 2, tức Văn Cao.", en: "Data to be entered in Lesson 22. Song 6 has idNhacsi = 2, that is Van Cao." } }]
        ] }
      ],
      giang: [["The foreign key copies a value that already exists in nhacsi. That is why it cannot count by itself.", "Khoá ngoài chép giá trị đã có trong nhacsi, nên không tự đếm được."]],
      hoiGV: [["Why is idNhacsi INT here?", "Vì sao idNhacsi ở đây kiểu INT?", "Để cùng kiểu với idNhacsi của nhacsi, hệ QTCSDL mới so khớp được."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Bảng nhacsi phải có trước bảng bannhac.", en: "nhacsi must exist before bannhac.", dung: true },
          { vi: "Trường idNhacsi của bannhac nên đặt AUTO_INCREMENT.", en: "idNhacsi in bannhac should be AUTO_INCREMENT.", dung: false, giai: { vi: "Khoá ngoài lấy mã đã có, không tự sinh.", en: "A foreign key takes existing ids; it does not make new ones." } },
          { vi: "idNhacsi của bannhac có thể là VARCHAR.", en: "idNhacsi in bannhac can be VARCHAR.", dung: false, giai: { vi: "Phải cùng kiểu INT với trường được tham chiếu.", en: "It must be INT like the referenced field." } },
          { vi: "Bảng banthuam có hai khoá ngoài.", en: "banthuam has two foreign keys.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · Bước 3–4. Khai báo khoá và lưu", en: "Period 2 · Steps 3–4. Keys and saving" },
      tieu: { vi: "Khoá chính, UNIQUE cho cặp trường, khoá ngoài", en: "Primary key, UNIQUE on a pair, foreign key" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Chuột phải idBannhac → Create new index → **PRIMARY**.", en: "Right-click idBannhac → Create new index → **PRIMARY**." },
            { vi: "Giữ Ctrl, chọn tenBannhac và idNhacsi → chuột phải → Create new index → **UNIQUE**.", en: "Hold Ctrl, select tenBannhac and idNhacsi → right-click → Create new index → **UNIQUE**." },
            { vi: "Thẻ **Foreign keys** → Thêm mới. Columns: idNhacsi; Reference table: nhacsi; Foreign columns: idNhacsi.", en: "**Foreign keys** tab → Add. Columns: idNhacsi; Reference table: nhacsi; Foreign columns: idNhacsi." },
            { vi: "Để On UPDATE, On DELETE là RESTRICT; nháy **Lưu**.", en: "Leave On UPDATE and On DELETE as RESTRICT; click **Save**." }
          ] }],
          [{ hinh: "tin11-bai20/tin11-h20-2.svg", alt: "Khai báo khoá ngoài của bảng bannhac ở thẻ Foreign keys", chu: { vi: "Minh hoạ: thẻ Foreign keys (sơ đồ giản lược)", en: "Illustration: the Foreign keys tab (simplified)" } }]
        ] },
        { ds: [
          { vi: "`CONSTRAINT FK_nhacsi FOREIGN KEY (idNhacsi)`", en: "`CONSTRAINT FK_nhacsi FOREIGN KEY (idNhacsi)`" },
          { vi: "`  REFERENCES nhacsi (idNhacsi) ON UPDATE RESTRICT ON DELETE RESTRICT`", en: "`  REFERENCES nhacsi (idNhacsi) ON UPDATE RESTRICT ON DELETE RESTRICT`" }
        ] }
      ],
      giang: [["Columns are fields of this table; Foreign columns are fields of the reference table.", "Columns là trường của bảng này; Foreign columns là trường của bảng tham chiếu."]],
      lenh: [["Declare the three keys and click Save.", "Khai báo ba khoá rồi nháy Lưu."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: RESTRICT bảo vệ dữ liệu thế nào? (Python)", en: "Hands-on: how does RESTRICT protect data? (Python)" },
      khoi: [
        { so: [
          { vi: "Chương trình tạo nhacsi (5 nhạc sĩ) và bannhac có khoá ngoài ON DELETE RESTRICT bằng SQLite.", en: "The program makes nhacsi (5 composers) and bannhac with a foreign key ON DELETE RESTRICT in SQLite." },
          { vi: "Gõ mã nhạc sĩ muốn xoá. Thử 2, rồi 5 (nhạc sĩ chưa có bài nào). Lần đầu có thể chờ vài giây.", en: "Type the id of a composer to delete. Try 2, then 5 (a composer with no songs yet). The first run may take a few seconds." }
        ] },
        { py: "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"PRAGMA foreign_keys = ON\")\ndb.execute(\"CREATE TABLE nhacsi (idNhacsi INTEGER PRIMARY KEY, tenNhacsi VARCHAR(255))\")\ndb.execute(\"\"\"CREATE TABLE bannhac (idBannhac INTEGER PRIMARY KEY, tenBannhac VARCHAR(255),\n    idNhacsi INT, CONSTRAINT FK_nhacsi FOREIGN KEY (idNhacsi)\n    REFERENCES nhacsi (idNhacsi) ON DELETE RESTRICT)\"\"\")\ndb.executemany(\"INSERT INTO nhacsi VALUES (?, ?)\", [(1, \"Đỗ Nhuận\"), (2, \"Văn Cao\"),\n    (3, \"Hoàng Việt\"), (4, \"Nguyễn Tài Tuệ\"), (5, \"Phạm Tuyên\")])\ndb.executemany(\"INSERT INTO bannhac VALUES (?, ?, ?)\", [(1, \"Du kích sông Thao\", 1),\n    (2, \"Trường ca sông Lô\", 2), (3, \"Tình ca\", 3), (4, \"Xa khơi\", 4), (6, \"Tiến về Hà Nội\", 2)])\n\nma = int(input(\"Delete composer id: \"))\nbai = [r[0] for r in db.execute(\"SELECT tenBannhac FROM bannhac WHERE idNhacsi = ?\", (ma,))]\nif db.execute(\"SELECT COUNT(*) FROM nhacsi WHERE idNhacsi = ?\", (ma,)).fetchone()[0] == 0:\n    print(\"No composer with id\", ma)\nelse:\n  try:\n    db.execute(\"DELETE FROM nhacsi WHERE idNhacsi = ?\", (ma,))\n    print(\"Deleted. Composers left:\", db.execute(\"SELECT COUNT(*) FROM nhacsi\").fetchone()[0])\n  except sqlite3.IntegrityError:\n    print(\"RESTRICT: cannot delete composer\", ma)\n    print(\"These songs still reference it:\", \", \".join(bai))", vao: "2" },
        { hoi: { cau: { vi: "Nếu không có RESTRICT mà vẫn xoá Văn Cao thì sao?", en: "Without RESTRICT, what happens if we delete Van Cao?" }, chon: [{ vi: "Không sao", en: "Nothing" }, { vi: "Hai bản nhạc trỏ tới nhạc sĩ không còn tồn tại", en: "Two songs point to a composer who no longer exists" }, { vi: "Bảng bannhac bị xoá", en: "bannhac is deleted" }], dung: 1, giai: { vi: "RESTRICT giữ cho dữ liệu nhất quán; em sẽ thấy lại ở Bài 22.", en: "RESTRICT keeps data consistent; you will see it again in Lesson 22." } } }
      ],
      giang: [["The database refuses to break the links. That is the job of a foreign key constraint.", "CSDL từ chối làm đứt liên kết. Đó là việc của ràng buộc khoá ngoài."]],
      lenh: [["Try 2, then 5, then 1.", "Thử 2, rồi 5, rồi 1."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Lỗi thường gặp", en: "Period 2 · Common errors" },
      tieu: { vi: "Lỗi thường gặp và cách sửa", en: "Common errors and fixes" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lỗi", en: "Error" }, { vi: "Vì sao sai", en: "Why it is wrong" }],
          hang: [
            [{ vi: "idNhacsi của bannhac là VARCHAR hay BIGINT", en: "idNhacsi in bannhac is VARCHAR or BIGINT" }, { vi: "Khác kiểu INT: MySQL báo lỗi, không tạo được khoá ngoài", en: "Not the same type INT: MySQL refuses the foreign key" }],
            [{ vi: "AUTO_INCREMENT cho khoá ngoài", en: "AUTO_INCREMENT on the foreign key" }, { vi: "Giá trị phải lấy theo mã đã có ở nhacsi", en: "Values must come from existing ids in nhacsi" }],
            [{ vi: "UNIQUE riêng cho tenBannhac", en: "UNIQUE on tenBannhac alone" }, { vi: "Hai nhạc sĩ không thể có bài trùng tên – không thực tế", en: "Two composers could never share a title – not realistic" }],
            [{ vi: "Nhầm Columns và Foreign columns", en: "Mixing up Columns and Foreign columns" }, { vi: "Columns: bảng đang tạo; Foreign columns: bảng tham chiếu", en: "Columns: this table; Foreign columns: the reference table" }],
            [{ vi: "Quên nháy Lưu", en: "Forgetting Save" }, { vi: "Bảng chưa được tạo", en: "The table is not created" }]
          ] } }
      ],
      giang: [["Check type, auto-increment and the two column boxes before you save.", "Kiểm tra kiểu, tự tăng và hai ô cột trước khi lưu."]],
      hoiGV: [["Which error stops MySQL from creating the foreign key?", "Lỗi nào khiến MySQL không tạo được khoá ngoài?", "Khác kiểu dữ liệu với trường được tham chiếu."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Tạo bảng banthuam; tạo bảng huyen", en: "Making banthuam; making huyen" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:** `banthuam(idBanthuam, idBannhac, idCasi)`", en: "**Practice:** `banthuam(idBanthuam, idBannhac, idCasi)`" } },
          { so: [
            { vi: "Ba trường INT; idBanthuam AUTO_INCREMENT, khoá chính.", en: "Three INT fields; idBanthuam AUTO_INCREMENT, primary key." },
            { vi: "Khoá ngoài 1: idBannhac → bannhac(idBannhac).", en: "Foreign key 1: idBannhac → bannhac(idBannhac)." },
            { vi: "Khoá ngoài 2: idCasi → casi(idCasi). Lưu.", en: "Foreign key 2: idCasi → casi(idCasi). Save." },
            { vi: "Mở rộng: UNIQUE (idBannhac, idCasi) để một ca sĩ không thu một bài hai lần.", en: "Extra: UNIQUE (idBannhac, idCasi) so a singer does not record one song twice." }
          ] }],
          [{ p: { vi: "**Vận dụng:** bảng huyen trong CSDL mylist.", en: "**Application:** the table huyen in mylist." } },
          { ds: [
            { vi: "idHuyen INT AUTO_INCREMENT, khoá chính.", en: "idHuyen INT AUTO_INCREMENT, primary key." },
            { vi: "tenHuyen VARCHAR(255); UNIQUE (tenHuyen, idTinh).", en: "tenHuyen VARCHAR(255); UNIQUE (tenHuyen, idTinh)." },
            { vi: "idTinh INT, khoá ngoài → tinh(idTinh).", en: "idTinh INT, foreign key → tinh(idTinh)." },
            { vi: "Từ 01/7/2025 chính quyền địa phương có hai cấp (tỉnh, xã); em có thể làm tương tự với bảng xa.", en: "Since 1 July 2025 local government has two levels (province, commune); you can do the same with a table xa." }
          ] }]
        ] }
      ],
      giang: [["banthuam needs two foreign keys: click Add twice on the Foreign keys tab.", "banthuam cần hai khoá ngoài: nháy Thêm mới hai lần ở thẻ Foreign keys."]],
      hoiGV: [["Why is UNIQUE on (tenHuyen, idTinh)?", "Vì sao UNIQUE cho cặp (tenHuyen, idTinh)?", "Hai tỉnh có thể có huyện trùng tên, nhưng trong một tỉnh thì không."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Nhờ AI đọc thông báo lỗi", en: "Asking AI to read an error message" },
      khoi: [
        { ds: [
          { vi: "Khi lưu bảng, MySQL có thể báo lỗi bằng tiếng Anh, ví dụ “Foreign key constraint is incorrectly formed”.", en: "When you save, MySQL may show an English error, for example “Foreign key constraint is incorrectly formed”." },
          { vi: "Có thể dán thông báo vào AI để được giải thích, nhưng phải kiểm tra lại trên bảng của mình: kiểu dữ liệu, bảng tham chiếu, trường tham chiếu.", en: "You can paste the message into AI for an explanation, but check your own table: types, reference table, referenced field." }
        ] },
        { hoi: { cau: { vi: "AI gợi ý “đổi idNhacsi của nhacsi sang VARCHAR cho khớp”. Em làm gì?", en: "AI suggests “change idNhacsi in nhacsi to VARCHAR so they match”. What do you do?" }, chon: [{ vi: "Làm theo ngay", en: "Do it at once" }, { vi: "Sửa idNhacsi của bannhac thành INT, giữ thiết kế", en: "Change idNhacsi in bannhac to INT and keep the design" }, { vi: "Xoá khoá ngoài", en: "Delete the foreign key" }], dung: 1, giai: { vi: "Sửa chỗ sai, không phá thiết kế đã đúng.", en: "Fix the wrong part; do not break the correct design." } } }
      ],
      giang: [["AI can explain errors well, but you decide the fix.", "AI giải thích lỗi tốt, nhưng em quyết định cách sửa."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Bảng bannhac có những trường nào? Khoá chính, khoá ngoài là gì?", en: "What fields does bannhac have? Which is the primary key and which the foreign key?" }, dap: { vi: "idBannhac, tenBannhac, idNhacsi; khoá chính idBannhac, khoá ngoài idNhacsi.", en: "idBannhac, tenBannhac, idNhacsi; primary key idBannhac, foreign key idNhacsi." } },
          { cau: { vi: "Ở thẻ Foreign keys của bannhac, cột Reference table chọn gì?", en: "On the Foreign keys tab of bannhac, what goes in Reference table?" }, chon: [{ vi: "bannhac", en: "bannhac" }, { vi: "nhacsi", en: "nhacsi" }, { vi: "casi", en: "casi" }], dung: 1, dap: { vi: "nhacsi.", en: "nhacsi." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Vì sao phải tạo nhacsi trước bannhac?", en: "Why must nhacsi come before bannhac?" }, dap: { vi: "Khai báo khoá ngoài phải chọn được bảng tham chiếu có sẵn.", en: "Declaring the foreign key needs an existing reference table." } },
          { cau: { vi: "RESTRICT ngăn điều gì?", en: "What does RESTRICT stop?" }, dap: { vi: "Sửa hoặc xoá dòng ở bảng tham chiếu khi còn dòng khác trỏ tới.", en: "Changing or deleting a row in the reference table while other rows still point to it." } },
          { cau: { vi: "Bảng banthuam có mấy khoá ngoài, tham chiếu bảng nào?", en: "How many foreign keys does banthuam have, and to which tables?" }, dap: { vi: "Hai: idBannhac → bannhac, idCasi → casi.", en: "Two: idBannhac → bannhac, idCasi → casi." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "LINKS", hang: [
          { dap: "COLUMNS", vt: 2, goiY: { vi: "Cột ở thẻ Foreign keys chứa trường của bảng đang tạo.", en: "The Foreign keys column that holds this table's field." } },
          { dap: "UNIQUE", vt: 2, goiY: { vi: "Khoá chống trùng lặp của cặp tenBannhac – idNhacsi.", en: "The key on the pair tenBannhac – idNhacsi." } },
          { dap: "INT", vt: 1, goiY: { vi: "Kiểu dữ liệu của idNhacsi ở cả hai bảng.", en: "The type of idNhacsi in both tables." } },
          { dap: "KEY", vt: 0, goiY: { vi: "FOREIGN … tạo liên kết giữa hai bảng.", en: "FOREIGN … links two tables." } },
          { dap: "SAVE", vt: 0, goiY: { vi: "Nút phải nháy để bảng được tạo.", en: "The button you must click to create the table." } }
        ], loiKet: { vi: "LINKS – khoá ngoài tạo các liên kết giữa các bảng.", en: "LINKS – foreign keys make the links between tables." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Bảng được tham chiếu phải tạo trước bảng có khoá ngoài.", en: "Referenced tables are created before tables with foreign keys." },
          { vi: "Khoá ngoài cùng kiểu với trường được tham chiếu, không tự tăng.", en: "A foreign key has the same type as the referenced field and no auto-increment." },
          { vi: "HeidiSQL: PRIMARY, UNIQUE bằng Create new index; khoá ngoài ở thẻ Foreign keys (Columns – Reference table – Foreign columns).", en: "HeidiSQL: PRIMARY and UNIQUE via Create new index; foreign keys on the Foreign keys tab (Columns – Reference table – Foreign columns)." }
        ] },
        { so: [
          { vi: "Giữ CSDL mymusic đủ bốn bảng để dùng ở Bài 21, 22.", en: "Keep mymusic with all four tables for Lessons 21 and 22." },
          { vi: "Hoàn thành Worksheet 20.", en: "Finish Worksheet 20." },
          { vi: "Chuẩn bị Bài 21. Thực hành cập nhật và truy xuất dữ liệu các bảng.", en: "Prepare for Lesson 21. Practice: updating and retrieving table data." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 21. Thực hành cập nhật và truy xuất dữ liệu các bảng.", en: "See you in Lesson 21. Practice: updating and retrieving table data." } }],
      giang: [["Thank you, everyone. Next time we fill the tables with data.", "Cảm ơn cả lớp. Lần sau ta nhập dữ liệu vào các bảng."]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Which table must exist before bannhac?", "Bảng nào phải có trước bảng bannhac?", "nhacsi, because bannhac refers to it."]]}, "7": {"l": [["Look at the table and find the foreign keys.", "Nhìn bảng và tìm các khoá ngoài."]], "t": [["reference", "/ˈrefrəns/", "tham chiếu"]]}, "8": {"l": [["Type an order and run the program.", "Gõ một thứ tự rồi chạy chương trình."]]}, "10": {"g": [["The foreign key field must have exactly the same type as the field it points to.", "Trường khoá ngoài phải cùng kiểu dữ liệu với trường mà nó tham chiếu."]], "t": [["data type", "/ˈdeɪtə taɪp/", "kiểu dữ liệu"]]}, "11": {"l": [["Stand up if you think it is true.", "Đứng lên nếu em cho là đúng."]], "m": "Với câu sai, mời HS nói lại câu đúng bằng tiếng Anh."}, "12": {"q": [["Why do we put UNIQUE on the pair tenBannhac and idNhacsi?", "Vì sao đặt UNIQUE cho cặp tenBannhac và idNhacsi?", "So one composer cannot have the same song twice (không nhập trùng)."]], "t": [["constraint", "/kənˈstreɪnt/", "ràng buộc"]]}, "13": {"q": [["Why can we delete composer 5 but not composer 2?", "Vì sao xoá được nhạc sĩ 5 mà không xoá được nhạc sĩ 2?", "Composer 5 has no songs; composer 2 still has songs in bannhac."]]}, "14": {"m": "Cho HS cố ý đặt idNhacsi kiểu VARCHAR để thấy lỗi, rồi đọc to thông báo lỗi tiếng Anh."}, "15": {"l": [["Work in pairs: one clicks, one checks.", "Làm theo cặp: một em thao tác, một em kiểm tra."]]}, "16": {"g": [["AI can explain an error, but you decide what to change.", "AI giải thích được lỗi, nhưng em là người quyết định sửa gì."]]}, "19": {"l": [["Save your database; we need it next lesson.", "Lưu CSDL lại; bài sau còn dùng."]], "m": "Gọi 2–3 HS nói một câu tiếng Anh về khoá ngoài."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
