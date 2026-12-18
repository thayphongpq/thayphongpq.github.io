/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 22. Thực hành cập nhật bảng dữ liệu có tham chiếu · 2 tiết (90 phút) · Chủ đề 6
   Nguồn: SGK Tin học 11 KNTT, Chủ đề 6 và dữ liệu theo bài giảng của thầy (qua trang tóm tắt tin-hoc/tin11-bai22.html). Chưa đối chiếu với tệp PowerPoint Bài 22 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: cách HeidiSQL hiện danh sách thả xuống cho khoá ngoài theo phiên bản ở phòng máy; mã lỗi MySQL 1452, 1451, 1062 theo trang tóm tắt;
   slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI) là mở rộng; dữ liệu huyện trước 01/7/2025 (đã ghi chú). Hai chương trình Python chạy SQLite trong trang; thông báo lỗi kiểu MySQL do chương trình tự in.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai22/. */
window.BAI_GIANG = {
  ma: "tin11-bai22",
  tieuDe: { vi: "Bài 22. Thực hành cập nhật bảng dữ liệu có tham chiếu", en: "Lesson 22. Practice: updating tables that reference other tables" },
  tomTat: "../tin-hoc/tin11-bai22.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Phòng máy có MySQL, HeidiSQL và CSDL mymusic (nhacsi, casi đã có dữ liệu); ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy SQL ngay trên trang).", en: "A computer lab with MySQL, HeidiSQL and mymusic (nhacsi and casi with data); TV (or projector); this bilingual slideshow (SQL runs on the page)." },
        { vi: "Phiếu từ vựng và Worksheet 22 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 22 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn Bài 20 (khoá ngoài, RESTRICT) và Bài 21 (thêm, sửa, xoá, SELECT).", en: "Review Lesson 20 (foreign keys, RESTRICT) and Lesson 21 (insert, edit, delete, SELECT)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, đọc thông báo lỗi tiếng Anh của MySQL và một phần Worksheet 22. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và đọc từ khoá trong thông báo lỗi. Lớp khá: Mức 3 – HS giải thích thông báo lỗi bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, reading MySQL's English error messages and part of Worksheet 22. New classes: Level 1 – only the word list and the keywords in the error messages. Stronger classes: Level 3 – Ss explain error messages in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 22 và thông báo lỗi MySQL; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "parent row", am: "/ˈpeərənt rəʊ/", nghia: "dòng ở bảng cha (bảng được tham chiếu)", cau: "Van Cao is a parent row for two songs." },
        { tu: "child row", am: "/tʃaɪld rəʊ/", nghia: "dòng ở bảng con (bảng có khoá ngoài)", cau: "Each song is a child row of a composer." },
        { tu: "integrity", am: "/ɪnˈteɡrəti/", nghia: "tính toàn vẹn", cau: "Foreign keys protect referential integrity." },
        { tu: "fail", am: "/feɪl/", nghia: "thất bại, không đạt", cau: "A foreign key constraint fails." },
        { tu: "drop-down list", am: "/ˈdrɒp daʊn lɪst/", nghia: "danh sách thả xuống", cau: "Choose the composer from the drop-down list." },
        { tu: "duplicate", am: "/ˈdjuːplɪkət/", nghia: "bản trùng, trùng lặp", cau: "Error 1062 means a duplicate entry." },
        { tu: "entry", am: "/ˈentri/", nghia: "mục nhập, giá trị nhập", cau: "The entry Xa khoi 4 already exists." },
        { tu: "protect", am: "/prəˈtekt/", nghia: "bảo vệ", cau: "The DBMS protects our data." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Đọc thông báo lỗi", en: "Reading an error" }, mau: ["Cannot add a child row: there is no composer with id 9.", "Cannot delete a parent row: two songs still refer to it."] },
          { chucNang: { vi: "Nêu nguyên nhân – cách sửa", en: "Cause and fix" }, mau: ["It failed because… so we must first…", "Delete the child rows first, then the parent row."] },
          { chucNang: { vi: "Mô tả nhập liệu", en: "Describing data entry" }, mau: ["I chose Van Cao from the drop-down list.", "The cell stores the composer's id, not the name."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc và giải thích các thông báo lỗi 1452, 1451, 1062 trong chương trình thử nghiệm và trên HeidiSQL.", en: "Ss use English when they read and explain errors 1452, 1451 and 1062 in the test program and in HeidiSQL." }
      },
      c4: {
        content: { vi: "Nhập dữ liệu bảng có khoá ngoài bằng danh sách thả xuống; hệ QTCSDL từ chối giá trị không tồn tại (1452), xoá/sửa dòng đang được tham chiếu (1451), trùng UNIQUE (1062); truy xuất bảng bannhac, banthuam.", en: "Entering data into tables with foreign keys via drop-down lists; the DBMS rejects missing values (1452), deleting or changing referenced rows (1451) and UNIQUE duplicates (1062); retrieving bannhac and banthuam." },
        communication: { vi: "Dùng mẫu câu ở mục b để đọc lỗi, nêu nguyên nhân và cách sửa, mô tả nhập liệu.", en: "Use the frames in b) to read errors, give causes and fixes, and describe data entry." },
        cognition: { vi: "Dự đoán kết quả thử nghiệm; suy ra thứ tự xoá ngược thứ tự tạo; nhận ra lỗi mà hệ QTCSDL không phát hiện được (chọn nhầm nhạc sĩ).", en: "Predict test results; work out that deleting goes in reverse order; notice errors the DBMS cannot catch (choosing the wrong composer)." },
        culture: { vi: "Bài hát Việt Nam trong dữ liệu; thái độ cẩn thận khi nhập liệu.", en: "Vietnamese songs in the data; care when entering data." }
      },
      phieu: {
        tomTat: [
          "A foreign key cell must hold a value that already exists in the referenced field; HeidiSQL offers a drop-down list taken from the reference table.",
          "MySQL rejects a child row whose foreign key value does not exist (error 1452) and a delete or id change of a parent row that is still referenced (error 1451).",
          "Data is entered in creation order (nhacsi, casi, bannhac, banthuam) and deleted in reverse order.",
          "The DBMS only checks that the id exists; if you choose the wrong composer, no error appears, so enter data carefully."
        ],
        viDu: {
          de: "Why can't we delete Van Cao (idNhacsi = 2) from nhacsi?",
          buoc: [
            "Step 1 – In bannhac, songs 2 and 6 have idNhacsi = 2.",
            "Step 2 – The foreign key uses ON DELETE RESTRICT, so MySQL shows error 1451.",
            "Step 3 – To delete him, first delete or change songs 2 and 6 (and any recordings of them in banthuam)."
          ]
        },
        cau: [
          { loai: "chon", de: "Adding a song with idNhacsi = 9 (no such composer) gives which error?", chon: ["1062", "1451", "1452", "No error"], dung: 2, dap: "C. 1452: cannot add a child row." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["parent row", "dòng bảng cha"], ["integrity", "tính toàn vẹn"], ["duplicate", "trùng lặp"], ["drop-down list", "danh sách thả xuống"]], dap: "1 – dòng bảng cha; 2 – tính toàn vẹn; 3 – trùng lặp; 4 – danh sách thả xuống." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "We can delete Phan Nhan (id 6) because no song refers to him.", dung: true }, { en: "MySQL warns us if we choose the wrong composer for a song.", dung: false }, { en: "We may type the name Van Cao in the idNhacsi cell.", dung: false }, { en: "We delete from banthuam before bannhac.", dung: true }], dap: "T – F – F – T." },
          { loai: "tinh", de: "Using the sample banthuam data, how many recordings does song 4 (Xa khoi) have?", dap: "Two: rows 4 (Tan Nhan) and 9 (Quoc Huong)." },
          { loai: "giaiThich", de: "Explain in English why adding Xa khoi with idNhacsi = 4 again gives error 1062.", dap: "bannhac has a unique key on (tenBannhac, idNhacsi); the pair (Xa khoi, 4) is already in the table, so it is a duplicate entry." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 22; dữ liệu ví dụ theo bài giảng trên lớp."
      },
      danhGia: {
        vatLi: [
          { vi: "Nhập đúng dữ liệu bảng bannhac, banthuam bằng danh sách thả xuống.", en: "Enters bannhac and banthuam correctly using drop-down lists." },
          { vi: "Giải thích được các lỗi 1452, 1451, 1062 và cách xử lí.", en: "Explains errors 1452, 1451 and 1062 and how to deal with them." },
          { vi: "Truy xuất được dữ liệu bảng có khoá ngoài.", en: "Retrieves data from tables with foreign keys." }
        ],
        ngonNgu: [
          { vi: "Dùng because, so, first… then để nêu nguyên nhân và cách sửa.", en: "Uses because, so and first… then for causes and fixes." },
          { vi: "Dùng đúng parent row, child row, duplicate, integrity.", en: "Uses parent row, child row, duplicate and integrity correctly." }
        ],
        exit: [
          { vi: "Muốn xoá tỉnh Hà Nội khỏi bảng tinh, phải làm gì trước?", en: "What must you do before deleting Ha Noi from tinh?" },
          { vi: "Nêu một lỗi nhập liệu mà hệ QTCSDL không phát hiện được.", en: "Name one data-entry mistake the DBMS cannot detect." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: dữ liệu tham chiếu", en: "Warm-up: referenced data" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu cách HeidiSQL kiểm soát dữ liệu khoá ngoài.", en: "Know the objectives; meet the key words; say how HeidiSQL controls foreign key data." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ý kiến nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What if a song has a composer id that does not exist?", "Nếu bản nhạc ghi mã nhạc sĩ không tồn tại thì sao?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["Which is the parent table here?", "Bảng cha ở đây là bảng nào?"]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["The DBMS should refuse it.", "Hệ QTCSDL nên từ chối."]] },
          ketLuan: { vi: "GV chốt: danh sách thả xuống, báo lỗi khi vi phạm – toàn vẹn tham chiếu.", en: "T concludes: drop-down lists and errors on violations – referential integrity.", noi: [["The DBMS protects the links.", "Hệ QTCSDL bảo vệ các liên kết."]] }
        } },
      { ten: { vi: "Nhập dữ liệu bannhac và thử vi phạm ràng buộc", en: "Entering bannhac and testing the constraints" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nhập dữ liệu bảng có khoá ngoài; quan sát và giải thích các lỗi 1452, 1451, 1062.", en: "Enter data into a table with a foreign key; observe and explain errors 1452, 1451 and 1062." },
        noiDung: { vi: "Nhiệm vụ 1: nhập 8 bản nhạc; chương trình thử nghiệm a–e; Nhiệm vụ 2 trên HeidiSQL; Đúng/Sai.", en: "Task 1: enter 8 songs; the a–e test program; Task 2 in HeidiSQL; true/false." },
        sanPham: { vi: "Bảng bannhac có 8 dòng; bảng kết quả thử nghiệm.", en: "bannhac with 8 rows; the table of test results." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu nhập bằng danh sách thả xuống (slide 7–8), giao chạy chương trình (slide 9), giao thử nghiệm trên HeidiSQL (slide 10).", en: "T demonstrates entry with the drop-down list (slides 7–8), sets the program (slide 9) and sets the tests in HeidiSQL (slide 10).", noi: [["Choose the composer; do not type the number.", "Chọn nhạc sĩ; đừng gõ số."]] },
          thucHien: { vi: "HS nhập 8 bản nhạc; dự đoán rồi chạy từng thử nghiệm.", en: "Ss enter 8 songs; they predict and then run each test.", noi: [["Predict: error or no error?", "Dự đoán: lỗi hay không lỗi?"]] },
          baoCao: { vi: "Nhóm điền bảng kết quả; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups fill in the results table; the class plays true/false (slide 11).", noi: [["Read the error message aloud.", "Đọc to thông báo lỗi."]] },
          ketLuan: { vi: "GV chốt ba loại lỗi; thứ tự xoá ngược thứ tự tạo.", en: "T sums up the three errors; delete in the reverse order of creation.", noi: [["Delete children first, then parents.", "Xoá con trước, cha sau."]] }
        } },
      { ten: { vi: "Truy xuất bảng có khoá ngoài, luyện tập, vận dụng", en: "Retrieving, practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Truy xuất bannhac, banthuam; nhập và truy xuất banthuam, huyen.", en: "Retrieve bannhac and banthuam; enter and retrieve banthuam and huyen." },
        noiDung: { vi: "Truy vấn bannhac; chương trình truy vấn bannhac, banthuam; lỗi thường gặp; luyện tập banthuam, vận dụng huyen; AI.", en: "Queries on bannhac; the bannhac/banthuam query program; common errors; practice with banthuam and huyen; AI." },
        sanPham: { vi: "Kết quả các câu truy vấn; bảng banthuam, huyen có dữ liệu.", en: "Query results; banthuam and huyen with data." },
        toChuc: {
          chuyenGiao: { vi: "GV hướng dẫn truy xuất (slide 12), giao chạy chương trình (slide 13), nêu lỗi thường gặp (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T guides retrieving (slide 12), sets the program (slide 13), shows common errors (slide 14), sets practice and application (slide 15) and discusses AI (slide 16).", noi: [["Which recordings does singer 3 have?", "Ca sĩ mã 3 có những bản thu âm nào?"]] },
          thucHien: { vi: "HS viết, chạy truy vấn; nhập banthuam, huyen; thử xoá tỉnh Hà Nội.", en: "Ss write and run queries; enter banthuam and huyen; try deleting Ha Noi.", noi: [["Try idCasi = 9 and read the error.", "Thử idCasi = 9 và đọc lỗi."]] },
          baoCao: { vi: "Nhóm đọc kết quả truy vấn bằng tiếng Anh.", en: "Groups read query results in English.", noi: [["Song 4 has two recordings.", "Bản nhạc 4 có hai bản thu âm."]] },
          ketLuan: { vi: "GV chốt: kết quả chỉ có mã; muốn có tên phải liên kết bảng (Bài 23).", en: "T concludes: results show only ids; to show names we join tables (Lesson 23).", noi: [["Names come next lesson.", "Tên sẽ có ở bài sau."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ CHILD.", en: "A 6-box game; the CHILD crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá CHILD.", en: "Mystery box answers; the keyword CHILD." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; giữ đủ dữ liệu mymusic; chuẩn bị Bài 23.", en: "Key points; keep all mymusic data; preparing for Lesson 23." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 23 (slide 20).", en: "T comments and asks Ss to prepare Lesson 23 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 6. Thực hành tạo và khai thác cơ sở dữ liệu", en: "Topic 6. Practice: creating and using a database" },
      tieu: { vi: "Bài 22. Thực hành cập nhật bảng dữ liệu có tham chiếu", en: "Lesson 22. Practice: updating tables that reference other tables" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. nhacsi and casi have data now.", "Chào cả lớp. nhacsi và casi đã có dữ liệu."],
        ["Today we fill bannhac and banthuam, and we will try to break the rules on purpose.", "Hôm nay ta nhập bannhac, banthuam và cố tình thử phá quy tắc."]
      ],
      lenh: [["Start HeidiSQL and open mymusic.", "Khởi động HeidiSQL và mở mymusic."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Cập nhật được dữ liệu cho bảng có khoá ngoài trong HeidiSQL.", en: "Update data in a table with a foreign key in HeidiSQL." },
          { vi: "Biết hệ QTCSDL kiểm soát khoá ngoài: chỉ nhận giá trị có trong bảng tham chiếu, không cho xoá dữ liệu đang được tham chiếu.", en: "Know how the DBMS controls foreign keys: it only accepts values in the reference table and refuses to delete referenced data." },
          { vi: "Truy xuất được dữ liệu của bảng có khoá ngoài.", en: "Retrieve data from tables with foreign keys." }
        ] }
      ],
      giang: [["Today the error messages are our teachers.", "Hôm nay các thông báo lỗi là thầy giáo của ta."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Nhập liệu chính xác; đọc hiểu thông báo lỗi và tự xử lí.", en: "Enter data accurately; read error messages and fix problems yourself." }],
            [{ vi: "AI", en: "AI" }, { vi: "Nhờ AI giải thích mã lỗi MySQL, đối chiếu với điều quan sát được.", en: "Ask AI to explain MySQL error codes and compare with what you see." }]
          ] } }
      ],
      giang: [["Reading an error message carefully is a real digital skill.", "Đọc kĩ thông báo lỗi là một kĩ năng số thật sự."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["parent row", "/ˈpeərənt rəʊ/", "dòng ở bảng cha"],
            ["child row", "/tʃaɪld rəʊ/", "dòng ở bảng con"],
            ["integrity", "/ɪnˈteɡrəti/", "tính toàn vẹn"],
            ["fail", "/feɪl/", "thất bại, không đạt"],
            ["drop-down list", "/ˈdrɒp daʊn lɪst/", "danh sách thả xuống"],
            ["duplicate", "/ˈdjuːplɪkət/", "trùng lặp"],
            ["entry", "/ˈentri/", "mục nhập"],
            ["protect", "/prəˈtekt/", "bảo vệ"]
          ] } }
      ],
      tu: [["integrity", "/ɪnˈteɡrəti/", "tính toàn vẹn"], ["duplicate", "/ˈdjuːplɪkət/", "trùng lặp"]],
      giang: [["Parent and child: nhacsi is the parent table, bannhac is the child table.", "Cha và con: nhacsi là bảng cha, bannhac là bảng con."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "HeidiSQL kiểm soát dữ liệu tham chiếu thế nào?", en: "How does HeidiSQL control referenced data?" },
      khoi: [
        { p: { vi: "Mỗi bản nhạc trong bannhac phải ghi mã của một nhạc sĩ đã có trong nhacsi. HeidiSQL hỗ trợ kiểm soát điều này như thế nào?", en: "Each song in bannhac must hold the id of a composer already in nhacsi. How does HeidiSQL help control this?" } },
        { ds: [
          { vi: "Ô khoá ngoài hiện **danh sách thả xuống** lấy từ bảng tham chiếu: chỉ chọn được giá trị đã có.", en: "The foreign key cell shows a **drop-down list** from the reference table: only existing values can be chosen." },
          { vi: "Gõ giá trị không có trong bảng tham chiếu: báo lỗi, không ghi dòng.", en: "Typing a value that is not in the reference table: an error, the row is not saved." },
          { vi: "Xoá hay sửa mã dòng ở bảng cha khi còn dòng con trỏ tới: báo lỗi.", en: "Deleting or changing the id of a parent row that children still point to: an error." }
        ] }
      ],
      giang: [["This is called referential integrity: the links between tables always match.", "Gọi là toàn vẹn tham chiếu: liên kết giữa các bảng luôn khớp nhau."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["parent row", "dòng ở bảng cha"],
          ["child row", "dòng ở bảng con"],
          ["integrity", "tính toàn vẹn"],
          ["drop-down list", "danh sách thả xuống"],
          ["duplicate", "trùng lặp"],
          ["protect", "bảo vệ"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Cập nhật bảng bannhac", en: "Period 1 · 1. Updating bannhac" },
      tieu: { vi: "Nhập trường khoá ngoài bằng danh sách thả xuống", en: "Entering the foreign key with a drop-down list" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Chọn bannhac → thẻ Dữ liệu → chuột phải → **Chèn hàng**.", en: "Select bannhac → Data tab → right-click → **Insert row**." },
            { vi: "Để trống idBannhac; nháy đúp tenBannhac, nhập tên bản nhạc.", en: "Leave idBannhac empty; double-click tenBannhac and type the title." },
            { vi: "Nháy đúp ô idNhacsi: chọn nhạc sĩ trong **danh sách thả xuống** lấy từ nhacsi.", en: "Double-click idNhacsi: choose the composer from the **drop-down list** taken from nhacsi." },
            { vi: "Nhấn Enter hoặc chuyển hàng để ghi; lặp lại.", en: "Press Enter or move to another row to save; repeat." }
          ] }],
          [{ hinh: "tin11-bai22/tin11-h22-1.svg", alt: "Nhập trường khoá ngoài idNhacsi bằng danh sách thả xuống", chu: { vi: "Minh hoạ: danh sách thả xuống cho idNhacsi (sơ đồ giản lược)", en: "Illustration: the drop-down list for idNhacsi (simplified)" } }]
        ] },
        { p: { vi: "Sửa, xoá làm như Bài 21 (ô idNhacsi thì chọn lại trong danh sách).", en: "Edit and delete as in Lesson 21 (for idNhacsi, choose again from the list)." } }
      ],
      giang: [["The list shows ids with names, so you do not need to remember the numbers.", "Danh sách hiện mã kèm tên, nên không phải nhớ số."]],
      hoiGV: [["Why is the drop-down list better than typing the number?", "Vì sao chọn trong danh sách tốt hơn gõ số?", "Chỉ chứa mã đã có, kèm tên dễ nhận ra; tránh gõ mã không tồn tại hoặc nhầm nhạc sĩ."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Dữ liệu bảng bannhac", en: "Period 1 · Data for bannhac" },
      tieu: { vi: "Nhập tám bản nhạc", en: "Entering eight songs" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: ["idBannhac", "tenBannhac", "idNhacsi", { vi: "(đối chiếu)", en: "(check)" }],
            hang: [
              ["1", "Du kích sông Thao", "1", "Đỗ Nhuận"],
              ["2", "Trường ca sông Lô", "2", "Văn Cao"],
              ["3", "Tình ca", "3", "Hoàng Việt"],
              ["4", "Xa khơi", "4", "Nguyễn Tài Tuệ"],
              ["5", "Việt Nam quê hương tôi", "1", "Đỗ Nhuận"],
              ["6", "Tiến về Hà Nội", "2", "Văn Cao"],
              ["7", "Nhạc rừng", "3", "Hoàng Việt"],
              ["8", "Tiếng hát giữa rừng Pắc Bó", "4", "Nguyễn Tài Tuệ"]
            ] } }],
          [{ ds: [
            { vi: "Cột “đối chiếu” chỉ để kiểm tra, không phải trường của bannhac: bảng chỉ lưu mã nhạc sĩ.", en: "The check column is only for checking, not a field of bannhac: the table stores only the composer id." },
            { vi: "`INSERT INTO bannhac (tenBannhac, idNhacsi) VALUES`", en: "`INSERT INTO bannhac (tenBannhac, idNhacsi) VALUES`" },
            { vi: "`  ('Du kích sông Thao', 1), ('Trường ca sông Lô', 2), …;`", en: "`  ('Du kich song Thao', 1), ('Truong ca song Lo', 2), …;` (with accents)" },
            { vi: "Lưu ý: hệ QTCSDL chỉ kiểm tra mã có tồn tại; chọn nhầm sang nhạc sĩ khác thì không báo lỗi nhưng dữ liệu đã sai.", en: "Note: the DBMS only checks that the id exists; choosing the wrong composer gives no error, but the data is wrong." }
          ] }]
        ] }
      ],
      giang: [["The computer cannot know that Xa khoi is by Nguyen Tai Tue. Only you can.", "Máy không biết Xa khơi là của Nguyễn Tài Tuệ. Chỉ em biết."]],
      lenh: [["Enter the eight songs and check with the last column.", "Nhập tám bản nhạc và đối chiếu với cột cuối."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: thử vi phạm ràng buộc (Python + SQLite)", en: "Hands-on: testing the constraints (Python + SQLite)" },
      khoi: [
        { so: [
          { vi: "Chương trình dựng nhacsi (mã 1–7) và bannhac (8 bài) với khoá ngoài RESTRICT, UNIQUE (tenBannhac, idNhacsi).", en: "The program builds nhacsi (ids 1–7) and bannhac (8 songs) with a RESTRICT foreign key and UNIQUE (tenBannhac, idNhacsi)." },
          { vi: "Gõ các chữ thử nghiệm a b c d e (xem bảng ở slide sau), dự đoán trước khi chạy. Lần đầu có thể chờ vài giây.", en: "Type the test letters a b c d e (see the table on the next slide) and predict before you run. The first run may take a few seconds." }
        ] },
        { py: "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"PRAGMA foreign_keys = ON\")\ndb.execute(\"CREATE TABLE nhacsi (idNhacsi INTEGER PRIMARY KEY, tenNhacsi VARCHAR(255))\")\ndb.execute(\"\"\"CREATE TABLE bannhac (idBannhac INTEGER PRIMARY KEY, tenBannhac VARCHAR(255), idNhacsi INT,\n    UNIQUE (tenBannhac, idNhacsi), FOREIGN KEY (idNhacsi) REFERENCES nhacsi (idNhacsi)\n    ON UPDATE RESTRICT ON DELETE RESTRICT)\"\"\")\ndb.executemany(\"INSERT INTO nhacsi VALUES (?, ?)\", enumerate([\"Đỗ Nhuận\", \"Văn Cao\", \"Hoàng Việt\",\n    \"Nguyễn Tài Tuệ\", \"Nguyễn Văn Tí\", \"Phan Nhân\", \"Phan Huỳnh Điểu\"], start=1))\ndb.executemany(\"INSERT INTO bannhac (tenBannhac, idNhacsi) VALUES (?, ?)\", [(\"Du kích sông Thao\", 1),\n    (\"Trường ca sông Lô\", 2), (\"Tình ca\", 3), (\"Xa khơi\", 4), (\"Việt Nam quê hương tôi\", 1),\n    (\"Tiến về Hà Nội\", 2), (\"Nhạc rừng\", 3), (\"Tiếng hát giữa rừng Pắc Bó\", 4)])\n\nthu = {\n    \"a\": (\"Add a song with idNhacsi = 9\", \"INSERT INTO bannhac (tenBannhac, idNhacsi) VALUES ('Bài mới', 9)\", 1452),\n    \"b\": (\"Delete Van Cao (id 2)\", \"DELETE FROM nhacsi WHERE idNhacsi = 2\", 1451),\n    \"c\": (\"Change Van Cao's id from 2 to 20\", \"UPDATE nhacsi SET idNhacsi = 20 WHERE idNhacsi = 2\", 1451),\n    \"d\": (\"Delete Phan Nhan (id 6)\", \"DELETE FROM nhacsi WHERE idNhacsi = 6\", 0),\n    \"e\": (\"Add Xa khoi with idNhacsi = 4 again\", \"INSERT INTO bannhac (tenBannhac, idNhacsi) VALUES ('Xa khơi', 4)\", 1062),\n}\nfor chu in input(\"Tests: \").lower().split():\n    if chu not in thu:\n        continue\n    mo_ta, lenh, ma = thu[chu]\n    print(chu + \")\", mo_ta)\n    try:\n        db.execute(lenh)\n        print(\"   OK - done.\")\n    except sqlite3.IntegrityError as loi:\n        if \"UNIQUE\" in str(loi):\n            print(\"   SQL Error (1062): Duplicate entry\")\n        elif ma == 1452:\n            print(\"   SQL Error (1452): Cannot add or update a child row: a foreign key constraint fails\")\n        else:\n            print(\"   SQL Error (1451): Cannot delete or update a parent row: a foreign key constraint fails\")", vao: "a b c d e" },
        { hoi: { cau: { vi: "Vì sao thử nghiệm d) xoá được Phan Nhân?", en: "Why does test d) delete Phan Nhan?" }, chon: [{ vi: "Vì Phan Nhân có mã lớn", en: "Because his id is large" }, { vi: "Vì chưa bản nhạc nào tham chiếu tới mã 6", en: "Because no song refers to id 6 yet" }, { vi: "Vì RESTRICT bị tắt", en: "Because RESTRICT is off" }], dung: 1, giai: { vi: "Không có dòng con nào trỏ tới mã 6 nên không vi phạm ràng buộc.", en: "No child row points to id 6, so no constraint is broken." } } }
      ],
      giang: [["Read each error: child row, parent row, duplicate entry.", "Đọc từng lỗi: dòng con, dòng cha, mục trùng."]],
      lenh: [["Run the tests one by one: type a, then b…", "Chạy từng thử nghiệm: gõ a, rồi b…"]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · 2. Hệ QTCSDL kiểm soát thế nào?", en: "Period 1 · 2. How the DBMS controls data" },
      tieu: { vi: "Kết quả các thử nghiệm trên HeidiSQL", en: "Test results in HeidiSQL" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Thử nghiệm", en: "Test" }, { vi: "Kết quả", en: "Result" }],
            hang: [
              [{ vi: "a) Thêm bài với idNhacsi = 9", en: "a) Add a song with idNhacsi = 9" }, { vi: "Lỗi 1452: không thêm được dòng con", en: "Error 1452: cannot add the child row" }],
              [{ vi: "b) Xoá Văn Cao (mã 2)", en: "b) Delete Van Cao (id 2)" }, { vi: "Lỗi 1451: bài 2 và 6 còn tham chiếu", en: "Error 1451: songs 2 and 6 still refer to him" }],
              [{ vi: "c) Sửa mã Văn Cao 2 → 20", en: "c) Change Van Cao's id 2 → 20" }, { vi: "Lỗi 1451 (On UPDATE RESTRICT)", en: "Error 1451 (On UPDATE RESTRICT)" }],
              [{ vi: "d) Xoá Phan Nhân (mã 6)", en: "d) Delete Phan Nhan (id 6)" }, { vi: "Xoá được", en: "Deleted" }],
              [{ vi: "e) Thêm lại Xa khơi, mã 4", en: "e) Add Xa khoi, id 4 again" }, { vi: "Lỗi 1062: trùng khoá UNIQUE", en: "Error 1062: UNIQUE duplicate" }]
            ] } }],
          [{ hinh: "tin11-bai22/tin11-h22-2.svg", alt: "Không xoá được dòng ở bảng tham chiếu khi còn dữ liệu tham chiếu", chu: { vi: "Minh hoạ: thông báo lỗi khi xoá (giản lược)", en: "Illustration: the delete error (simplified)" } },
          { p: { vi: "Xoá theo thứ tự ngược thứ tự tạo: banthuam → bannhac → nhacsi. Sau thử nghiệm d), thêm lại Phan Nhân để dùng cho bài sau.", en: "Delete in reverse order of creation: banthuam → bannhac → nhacsi. After test d), add Phan Nhan back for later lessons." } }]
        ] }
      ],
      giang: [["Error 1451 is not HeidiSQL breaking. It is MySQL protecting your data.", "Lỗi 1451 không phải HeidiSQL hỏng. Đó là MySQL bảo vệ dữ liệu."]],
      hoiGV: [["How can we delete Van Cao if we really need to?", "Nếu thật sự cần xoá Văn Cao thì làm sao?", "Xoá (hoặc sửa) các bản nhạc 2, 6 trước, và các bản thu âm của chúng trong banthuam trước nữa."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Ô idNhacsi lưu mã số của nhạc sĩ, không lưu tên.", en: "The idNhacsi cell stores the composer's id, not the name.", dung: true },
          { vi: "Chọn nhầm nhạc sĩ thì MySQL sẽ báo lỗi.", en: "MySQL shows an error if you choose the wrong composer.", dung: false, giai: { vi: "Mã vẫn tồn tại nên không có lỗi; phải nhập cẩn thận.", en: "The id exists, so there is no error; enter data carefully." } },
          { vi: "Khi nhacsi còn trống, không nhập được bannhac.", en: "While nhacsi is empty, you cannot enter bannhac.", dung: true },
          { vi: "Lỗi 1062 nghĩa là khoá ngoài không tồn tại.", en: "Error 1062 means the foreign key does not exist.", dung: false, giai: { vi: "1062 là trùng lặp (UNIQUE); 1452 mới là khoá ngoài không tồn tại.", en: "1062 is a duplicate (UNIQUE); 1452 is a missing foreign key value." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Truy xuất bảng bannhac", en: "Period 2 · 3. Retrieving bannhac" },
      tieu: { vi: "Truy vấn bảng có khoá ngoài", en: "Querying a table with a foreign key" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "`SELECT * FROM bannhac WHERE idNhacsi = 2;`", en: "`SELECT * FROM bannhac WHERE idNhacsi = 2;`" },
            { vi: "→ 2 Trường ca sông Lô 2; 6 Tiến về Hà Nội 2", en: "→ 2 Truong ca song Lo 2; 6 Tien ve Ha Noi 2" },
            { vi: "`SELECT tenBannhac FROM bannhac WHERE idNhacsi IN (1, 3) ORDER BY tenBannhac;`", en: "`SELECT tenBannhac FROM bannhac WHERE idNhacsi IN (1, 3) ORDER BY tenBannhac;`" },
            { vi: "→ Du kích sông Thao, Nhạc rừng, Tình ca, Việt Nam quê hương tôi", en: "→ Du kich song Thao, Nhac rung, Tinh ca, Viet Nam que huong toi" }
          ] }],
          [{ p: { vi: "Kết quả chỉ hiện **mã** nhạc sĩ. Muốn hiện kèm **tên** nhạc sĩ phải truy xuất qua liên kết hai bảng – Bài 23.", en: "The result shows only the composer **id**. To show the composer **name**, we must query through the link between two tables – Lesson 23." } },
          { hoi: { cau: { vi: "Bài có mã 3–6 của nhạc sĩ mã 4, mã bài giảm dần?", en: "Songs with ids 3–6 by composer 4, largest id first?" }, chon: [{ vi: "8 Tiếng hát…; 4 Xa khơi", en: "8 Tieng hat…; 4 Xa khoi" }, { vi: "Chỉ 4 Xa khơi", en: "Only 4 Xa khoi" }, { vi: "Không có dòng nào", en: "No rows" }], dung: 1, giai: { vi: "Bài 8 cũng của nhạc sĩ 4 nhưng mã lớn hơn 6.", en: "Song 8 is also by composer 4 but its id is above 6." } } }]
        ] }
      ],
      giang: [["Same SELECT as Lesson 21; the conditions now use the foreign key.", "SELECT như Bài 21; điều kiện giờ dùng khoá ngoài."]],
      lenh: [["Write the query for the last question.", "Viết câu truy vấn cho câu hỏi cuối."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: truy vấn bannhac và banthuam (Python + SQLite)", en: "Hands-on: querying bannhac and banthuam (Python + SQLite)" },
      khoi: [
        { so: [
          { vi: "Có sẵn bảng bannhac (8 bài) và banthuam (9 bản thu âm như slide 15). Gõ một câu SELECT trên một trong hai bảng.", en: "bannhac (8 songs) and banthuam (9 recordings, as on slide 15) are ready. Type one SELECT on either table." },
          { vi: "Thử: `SELECT * FROM banthuam WHERE idCasi = 3;` rồi `... ORDER BY idCasi, idBannhac;`", en: "Try: `SELECT * FROM banthuam WHERE idCasi = 3;` then `... ORDER BY idCasi, idBannhac;`" }
        ] },
        { py: "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE bannhac (idBannhac INTEGER PRIMARY KEY, tenBannhac VARCHAR(255), idNhacsi INT)\")\ndb.execute(\"CREATE TABLE banthuam (idBanthuam INTEGER PRIMARY KEY, idBannhac INT, idCasi INT)\")\ndb.executemany(\"INSERT INTO bannhac (tenBannhac, idNhacsi) VALUES (?, ?)\", [(\"Du kích sông Thao\", 1),\n    (\"Trường ca sông Lô\", 2), (\"Tình ca\", 3), (\"Xa khơi\", 4), (\"Việt Nam quê hương tôi\", 1),\n    (\"Tiến về Hà Nội\", 2), (\"Nhạc rừng\", 3), (\"Tiếng hát giữa rừng Pắc Bó\", 4)])\ndb.executemany(\"INSERT INTO banthuam (idBannhac, idCasi) VALUES (?, ?)\",\n    [(1, 1), (2, 4), (3, 2), (4, 3), (5, 5), (6, 1), (7, 2), (8, 3), (4, 4)])\n\ncau = input(\"Query: \").strip()\nif not cau.upper().startswith(\"SELECT\"):\n    print(\"Only SELECT queries here.\")\nelse:\n    try:\n        cur = db.execute(cau)\n        print(\" | \".join(c[0] for c in cur.description))\n        dong = cur.fetchall()\n        for d in dong:\n            print(\" | \".join(str(x) for x in d))\n        print(len(dong), \"row(s)\")\n    except sqlite3.Error as loi:\n        print(\"ERROR:\", loi)", vao: "SELECT * FROM banthuam WHERE idBannhac = 4;" },
        { hoi: { cau: { vi: "`SELECT * FROM banthuam WHERE idCasi = 1 OR idCasi = 2;` cho mấy dòng?", en: "How many rows does `SELECT * FROM banthuam WHERE idCasi = 1 OR idCasi = 2;` return?" }, chon: [{ vi: "2", en: "2" }, { vi: "4", en: "4" }, { vi: "9", en: "9" }], dung: 1, giai: { vi: "Dòng 1, 3, 6, 7.", en: "Rows 1, 3, 6 and 7." } } }
      ],
      giang: [["One song can have many recordings: song 4 appears twice in banthuam.", "Một bản nhạc có thể có nhiều bản thu âm: bài 4 xuất hiện hai lần."]],
      lenh: [["Predict, then run. Then write your own query.", "Dự đoán rồi chạy. Sau đó tự viết câu truy vấn."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Lỗi thường gặp", en: "Period 2 · Common errors" },
      tieu: { vi: "Lỗi thường gặp khi cập nhật bảng có tham chiếu", en: "Common errors when updating referencing tables" },
      khoi: [
        { bang: {
          dau: [{ vi: "Tình huống", en: "Situation" }, { vi: "Vì sao / cách xử lí", en: "Why / what to do" }],
          hang: [
            [{ vi: "Nhập bannhac khi nhacsi còn trống", en: "Entering bannhac while nhacsi is empty" }, { vi: "Danh sách thả xuống trống, mọi giá trị đều lỗi 1452; nhập nhacsi trước", en: "The drop-down list is empty and every value gives 1452; fill nhacsi first" }],
            [{ vi: "Gõ “Văn Cao” vào ô idNhacsi", en: "Typing Van Cao in the idNhacsi cell" }, { vi: "Ô lưu mã số INT; chọn trong danh sách", en: "The cell stores an INT id; choose from the list" }],
            [{ vi: "Thấy lỗi 1451 nghĩ phần mềm hỏng", en: "Thinking error 1451 means the software is broken" }, { vi: "Đó là bảo vệ dữ liệu; xoá dòng con trước", en: "It is data protection; delete the child rows first" }],
            [{ vi: "Chọn nhầm nhạc sĩ", en: "Choosing the wrong composer" }, { vi: "Không có lỗi nhưng dữ liệu sai; nhập cẩn thận, đối chiếu", en: "No error but wrong data; enter carefully and check" }]
          ] } }
      ],
      giang: [["The DBMS checks that the link exists, not that it is true.", "Hệ QTCSDL kiểm tra liên kết có tồn tại, không kiểm tra liên kết có đúng."]],
      hoiGV: [["Which mistake does the DBMS never catch?", "Lỗi nào hệ QTCSDL không bao giờ phát hiện?", "Chọn nhầm sang một mã khác vẫn tồn tại."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Bảng banthuam và bảng huyen", en: "The tables banthuam and huyen" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:** nhập banthuam (hai khoá ngoài, cả hai chọn trong danh sách) rồi truy xuất.", en: "**Practice:** enter banthuam (two foreign keys, both chosen from lists), then retrieve." } },
          { bang: {
            dau: ["id", "idBannhac", "idCasi", { vi: "(đối chiếu)", en: "(check)" }],
            hang: [["1", "1", "1", "Du kích sông Thao – Trần Khánh"], ["2", "2", "4", "Trường ca sông Lô – Quốc Hương"], ["3", "3", "2", "Tình ca – Lê Dung"], ["4", "4", "3", "Xa khơi – Tân Nhàn"], ["…", "…", "…", "…"], ["9", "4", "4", "Xa khơi – Quốc Hương"]]
          } }],
          [{ p: { vi: "**Vận dụng:** nhập bảng huyen (CSDL mylist), ô idTinh chọn trong danh sách tỉnh.", en: "**Application:** enter huyen (database mylist); choose idTinh from the province list." } },
          { ds: [
            { vi: "Ba Đình, Hoàn Kiếm (5 Hà Nội); Lê Chân, Ngô Quyền (6 Hải Phòng); Chợ Mới (1 An Giang); Lai Vung (4 Đồng Tháp).", en: "Ba Dinh, Hoan Kiem (5 Ha Noi); Le Chan, Ngo Quyen (6 Hai Phong); Cho Moi (1 An Giang); Lai Vung (4 Dong Thap)." },
            { vi: "`SELECT * FROM huyen WHERE idTinh = 5;`", en: "`SELECT * FROM huyen WHERE idTinh = 5;`" },
            { vi: "Thử xoá Hà Nội (lỗi 1451), xoá Quảng Trị (được).", en: "Try deleting Ha Noi (error 1451), then Quang Tri (deleted)." },
            { vi: "Dữ liệu trước 01/7/2025; nay không còn cấp huyện.", en: "Data from before 1 July 2025; districts no longer exist." }
          ] }]
        ] }
      ],
      giang: [["Try idCasi = 9 in banthuam: which error do you get?", "Thử idCasi = 9 trong banthuam: lỗi gì?"]],
      hoiGV: [["Why can we delete Quang Tri but not Ha Noi?", "Vì sao xoá được Quảng Trị mà không xoá được Hà Nội?", "Chưa có huyện nào tham chiếu tới Quảng Trị; Hà Nội còn Ba Đình, Hoàn Kiếm."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Nhờ AI giải thích mã lỗi", en: "Asking AI about error codes" },
      khoi: [
        { ds: [
          { vi: "Dán thông báo “SQL Error (1451): Cannot delete or update a parent row…” vào AI để hỏi nghĩa và cách xử lí.", en: "Paste “SQL Error (1451): Cannot delete or update a parent row…” into AI and ask what it means and what to do." },
          { vi: "AI có thể gợi ý nhiều cách; chọn cách giữ đúng dữ liệu, không phá ràng buộc.", en: "AI may suggest several ways; choose the one that keeps the data right and the constraints in place." }
        ] },
        { hoi: { cau: { vi: "AI gợi ý `SET FOREIGN_KEY_CHECKS = 0;` rồi xoá Văn Cao. Em nghĩ sao?", en: "AI suggests `SET FOREIGN_KEY_CHECKS = 0;` and then deleting Van Cao. What do you think?" }, chon: [{ vi: "Hay, làm ngay", en: "Great, do it now" }, { vi: "Không nên: tắt kiểm tra sẽ để lại bài hát trỏ tới nhạc sĩ không tồn tại", en: "Better not: turning checks off leaves songs pointing to a composer who does not exist" }, { vi: "Xoá cả CSDL", en: "Delete the whole database" }], dung: 1, giai: { vi: "Cách đúng: xử lí dòng con trước, giữ toàn vẹn tham chiếu.", en: "The right way: deal with the child rows first and keep referential integrity." } } }
      ],
      giang: [["A quick fix that breaks integrity is not a fix.", "Cách sửa nhanh mà phá toàn vẹn thì không phải cách sửa."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "HeidiSQL hỗ trợ nhập ô khoá ngoài bằng gì?", en: "How does HeidiSQL help you fill a foreign key cell?" }, dap: { vi: "Danh sách thả xuống lấy từ bảng tham chiếu.", en: "A drop-down list from the reference table." } },
          { cau: { vi: "Lỗi khi xoá dòng cha còn được tham chiếu là mã nào?", en: "Which error appears when you delete a parent row that is still referenced?" }, chon: [{ vi: "1062", en: "1062" }, { vi: "1451", en: "1451" }, { vi: "1452", en: "1452" }], dung: 1, dap: { vi: "1451.", en: "1451." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Thứ tự xoá dữ liệu bốn bảng của mymusic?", en: "In which order do you delete data from the four mymusic tables?" }, dap: { vi: "banthuam → bannhac → nhacsi, casi.", en: "banthuam → bannhac → nhacsi, casi." } },
          { cau: { vi: "Bản nhạc 4 (Xa khơi) có mấy bản thu âm?", en: "How many recordings does song 4 (Xa khoi) have?" }, dap: { vi: "Hai: dòng 4 (Tân Nhàn) và dòng 9 (Quốc Hương).", en: "Two: row 4 (Tan Nhan) and row 9 (Quoc Huong)." } },
          { cau: { vi: "Toàn vẹn tham chiếu là gì?", en: "What is referential integrity?" }, dap: { vi: "Dữ liệu giữa các bảng luôn khớp: mọi khoá ngoài đều trỏ tới dòng có thật.", en: "Data between tables always matches: every foreign key points to a real row." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "CHILD", hang: [
          { dap: "CASI", vt: 0, goiY: { vi: "Bảng ca sĩ, được banthuam tham chiếu.", en: "The singers table, referenced by banthuam." } },
          { dap: "HEIDISQL", vt: 0, goiY: { vi: "Phần mềm có danh sách thả xuống để nhập khoá ngoài.", en: "The program with a drop-down list for foreign keys." } },
          { dap: "INTEGRITY", vt: 0, goiY: { vi: "Toàn vẹn tham chiếu: referential …", en: "Referential …" } },
          { dap: "LIST", vt: 0, goiY: { vi: "Drop-down …: danh sách thả xuống.", en: "Drop-down …" } },
          { dap: "DUPLICATE", vt: 0, goiY: { vi: "Lỗi 1062: … entry.", en: "Error 1062: … entry." } }
        ], loiKet: { vi: "CHILD – dòng con phải trỏ tới dòng cha có thật.", en: "CHILD – a child row must point to a real parent row." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Giá trị khoá ngoài phải có trong trường được tham chiếu; HeidiSQL hỗ trợ bằng danh sách thả xuống.", en: "A foreign key value must exist in the referenced field; HeidiSQL helps with a drop-down list." },
          { vi: "Hệ QTCSDL từ chối giá trị không tồn tại (1452) và xoá/sửa dòng cha còn được tham chiếu (1451): toàn vẹn tham chiếu.", en: "The DBMS rejects missing values (1452) and deleting or changing referenced parent rows (1451): referential integrity." },
          { vi: "Thêm dữ liệu: bảng cha trước; xoá dữ liệu: bảng con trước.", en: "Add data to parent tables first; delete from child tables first." }
        ] },
        { so: [
          { vi: "Giữ đủ dữ liệu bốn bảng mymusic (thêm lại Phan Nhân nếu đã xoá).", en: "Keep all four mymusic tables full (add Phan Nhan back if you deleted him)." },
          { vi: "Hoàn thành Worksheet 22.", en: "Finish Worksheet 22." },
          { vi: "Chuẩn bị Bài 23. Thực hành truy xuất dữ liệu qua liên kết các bảng.", en: "Prepare for Lesson 23. Practice: retrieving data through linked tables." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 23. Thực hành truy xuất dữ liệu qua liên kết các bảng.", en: "See you in Lesson 23. Practice: retrieving data through linked tables." } }],
      giang: [["Thank you, everyone. Next time we show names instead of ids.", "Cảm ơn cả lớp. Lần sau ta hiện tên thay cho mã."]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Can a song have a composer who is not in nhacsi?", "Một bài hát có thể có nhạc sĩ không có trong nhacsi không?", "No, the foreign key does not allow it."]]}, "7": {"l": [["Choose the composer from the list; do not type the number.", "Chọn nhạc sĩ trong danh sách; đừng gõ số."]], "t": [["drop-down list", "/ˈdrɒp daʊn lɪst/", "danh sách thả xuống"]]}, "8": {"l": [["Check each song with your partner.", "Kiểm tra từng bài hát với bạn bên cạnh."]]}, "9": {"q": [["Predict: will test a) work?", "Dự đoán: thử nghiệm a) có chạy được không?", "No, composer 9 does not exist (lỗi 1452)."]]}, "10": {"g": [["Error 1452 means the parent row is missing; error 1451 means the parent row is still in use.", "Lỗi 1452: thiếu hàng cha; lỗi 1451: hàng cha vẫn đang được dùng."]], "t": [["parent row", "/ˈpeərənt rəʊ/", "hàng cha"], ["child row", "/tʃaɪld rəʊ/", "hàng con"]]}, "11": {"l": [["Hands up for true, hands down for false.", "Giơ tay nếu đúng, bỏ tay nếu sai."]]}, "12": {"t": [["IN", "/ɪn/", "thuộc tập giá trị"]]}, "14": {"m": "Chia lớp thành nhóm, mỗi nhóm giải thích một lỗi bằng một câu tiếng Anh."}, "15": {"l": [["Fill the parent tables first, then the child tables.", "Nhập bảng cha trước, rồi đến bảng con."]]}, "16": {"g": [["Turning off FOREIGN_KEY_CHECKS breaks the rules that protect our data.", "Tắt FOREIGN_KEY_CHECKS là phá các quy tắc bảo vệ dữ liệu."]], "t": [["referential integrity", "/ˌrefəˈrenʃl ɪnˈteɡrəti/", "toàn vẹn tham chiếu"]]}, "19": {"l": [["Before you leave, check that all four tables have data.", "Trước khi về, kiểm tra bốn bảng đều có dữ liệu."]], "m": "Gọi HS nhắc lại hai mã lỗi 1451, 1452 và ý nghĩa bằng tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
