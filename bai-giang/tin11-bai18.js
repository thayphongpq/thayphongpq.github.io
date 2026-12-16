/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 18. Thực hành xác định cấu trúc bảng và các trường khoá · soạn 2 tiết (90 phút) · Chủ đề 6
   Nguồn: SGK Tin học 11 KNTT, trang 86–90 và dữ liệu ví dụ theo bài giảng trên lớp (qua trang tóm tắt tin-hoc/tin11-bai18.html).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   LỆCH PPCT: ghi chú PPCT ngày 15/12 ghi Bài 18 là 3 tiết; bài này soạn 2 tiết, thầy có thể tách slide 15 (luyện tập, vận dụng) thành tiết 3.
   Thầy kiểm tra giúp: slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI) là mở rộng; ví dụ tỉnh – huyện ở slide 15 là đơn vị hành chính trước năm 2025.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai18/. */
window.BAI_GIANG = {
  ma: "tin11-bai18",
  tieuDe: { vi: "Bài 18. Thực hành xác định cấu trúc bảng và các trường khoá", en: "Lesson 18. Practice: deciding table structures and key fields" },
  tomTat: "../tin-hoc/tin11-bai18.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · PPCT ghi 3 tiết, thầy có thể tách phần luyện tập, vận dụng sang tiết 3",
    thietBi: {
      gv: [
        { vi: "Phòng máy, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "A computer lab, TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Phiếu từ vựng và Worksheet 18 (Phụ lục 2, 3); giấy A3 cho nhóm vẽ bảng.", en: "The vocabulary handout and Worksheet 18 (Appendices 2 and 3); A3 paper for groups to draw tables." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn lại Bài 13: bảng, khoá chính, khoá ngoài; Bài 17: MySQL.", en: "Review Lesson 13: tables, primary and foreign keys; Lesson 17: MySQL." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 18 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên ba loại khoá. Lớp khá: Mức 3 – nhóm trình bày thiết kế CSDL của mình bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 18 in English. New classes: Level 1 – only the word list and the names of the three key types. Stronger classes: Level 3 – groups present their database design in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 18; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "redundancy", am: "/rɪˈdʌndənsi/", nghia: "sự dư thừa (dữ liệu)", cau: "Writing Van Cao four times is redundancy." },
        { tu: "consistent", am: "/kənˈsɪstənt/", nghia: "nhất quán", cau: "Data stays consistent when each name is stored once." },
        { tu: "primary key", am: "/ˈpraɪməri kiː/", nghia: "khoá chính", cau: "idNhacsi is the primary key of nhacsi." },
        { tu: "foreign key", am: "/ˈfɒrən kiː/", nghia: "khoá ngoài", cau: "idNhacsi in bannhac is a foreign key." },
        { tu: "reference", am: "/ˈrefrəns/", nghia: "tham chiếu", cau: "A foreign key references the primary key of another table." },
        { tu: "unique", am: "/juˈniːk/", nghia: "duy nhất, cấm trùng lặp", cau: "The pair (title, composer) must be unique." },
        { tu: "data type", am: "/ˈdeɪtə taɪp/", nghia: "kiểu dữ liệu", cau: "The data type of tenNhacsi is VARCHAR(255)." },
        { tu: "auto-increment", am: "/ˌɔːtəʊ ˈɪŋkrəmənt/", nghia: "tự động tăng", cau: "With AUTO_INCREMENT, the DBMS numbers new rows 1, 2, 3…" }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả cấu trúc bảng", en: "Describing a table" }, mau: ["The table nhacsi has two fields: idNhacsi and tenNhacsi.", "idBannhac is an INT with AUTO_INCREMENT."] },
          { chucNang: { vi: "Giải thích lí do", en: "Giving reasons" }, mau: ["We split the table because composer names are repeated.", "tenNhacsi cannot be the primary key because two composers may have the same name."] },
          { chucNang: { vi: "Mô tả liên kết", en: "Describing links" }, mau: ["idCasi in banthuam references idCasi in casi.", "Each song belongs to one composer."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc kết quả chương trình đếm dư thừa và chương trình kiểm tra khoá, khi trình bày thiết kế bảng của nhóm.", en: "Ss use English when they read the output of the redundancy program and the key-check program, and when they present their group's table design." }
      },
      c4: {
        content: { vi: "Năm bước thiết kế CSDL: xem xét bài toán, tạo lập bảng, tách bảng, xác định khoá, xác định kiểu dữ liệu; ba loại khoá; AUTO_INCREMENT.", en: "Five design steps: study the problem, make a table, split tables, decide keys, decide data types; three kinds of key; AUTO_INCREMENT." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả bảng, giải thích lí do tách bảng và chọn khoá, mô tả liên kết.", en: "Use the frames in b) to describe tables, explain why we split tables and choose keys, and describe links." },
        cognition: { vi: "Phân tích dư thừa; đánh giá trường nào làm được khoá; thiết kế CSDL cho bài toán mới.", en: "Analyse redundancy; judge which fields can be keys; design a database for a new problem." },
        culture: { vi: "Trân trọng âm nhạc cách mạng Việt Nam qua dữ liệu ví dụ; cẩn thận, chính xác khi thiết kế dữ liệu.", en: "Appreciate Vietnamese revolutionary songs through the sample data; be careful and accurate when designing data." }
      },
      phieu: {
        tomTat: [
          "Designing a database has five steps: study the problem, make a first table and choose a primary key, split the table to reduce redundancy, decide the keys, and decide the data types.",
          "Splitting the recordings list gives four tables: nhacsi(idNhacsi, tenNhacsi), casi(idCasi, tenCasi), bannhac(idBannhac, tenBannhac, idNhacsi) and banthuam(idBanthuam, idBannhac, idCasi).",
          "A primary key identifies each row; a foreign key references the primary key of another table; a unique key stops repeated values in a field or group of fields that is not the primary key.",
          "Primary keys use INT with AUTO_INCREMENT; foreign keys use INT without AUTO_INCREMENT; names use VARCHAR(255)."
        ],
        viDu: {
          de: "Why is the unique key of bannhac the pair (tenBannhac, idNhacsi) and not tenBannhac alone?",
          buoc: [
            "Step 1 – Two different composers may write songs with the same title, so tenBannhac alone may repeat.",
            "Step 2 – One composer does not write two songs with the same title, so the pair must not repeat.",
            "Step 3 – UNIQUE (tenBannhac, idNhacsi) stops us entering the same song twice but still allows equal titles by different composers."
          ]
        },
        cau: [
          { loai: "chon", de: "Which field is a foreign key in banthuam?", chon: ["idBanthuam", "idCasi", "tenCasi", "tenBannhac"], dung: 1, dap: "B. idCasi (it references casi)." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["redundancy", "dư thừa"], ["consistent", "nhất quán"], ["reference", "tham chiếu"], ["unique", "cấm trùng lặp"]], dap: "1 – dư thừa; 2 – nhất quán; 3 – tham chiếu; 4 – cấm trùng lặp." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "tenNhacsi is a good primary key for nhacsi.", dung: false }, { en: "A foreign key should not use AUTO_INCREMENT.", dung: true }, { en: "nhacsi must be created before bannhac.", dung: true }, { en: "VARCHAR(255) holds text of exactly 255 characters.", dung: false }], dap: "F – T – T – F." },
          { loai: "tinh", de: "In the 10-row recordings list, Van Cao appears 4 times and each other composer twice. After splitting, each name is stored once. How many composer names do we store before and after?", dap: "Before: 4 + 2 + 2 + 2 = 10 names; after: 4 names (one per composer)." },
          { loai: "giaiThich", de: "Explain in English why we add the field idBanthuam to the first table.", dap: "None of the other fields has values that never repeat (a title, a composer or a singer can appear many times), so we need a number that is different for every recording to be the primary key." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 18; dữ liệu ví dụ theo bài giảng trên lớp."
      },
      danhGia: {
        vatLi: [
          { vi: "Trình bày được năm bước xác định cấu trúc bảng.", en: "Explains the five steps for deciding table structures." },
          { vi: "Tách được bảng để hạn chế dư thừa; xác định đúng khoá chính, khoá ngoài, khoá cấm trùng lặp.", en: "Splits tables to reduce redundancy; finds the primary, foreign and unique keys correctly." },
          { vi: "Chọn được kiểu dữ liệu phù hợp cho từng trường.", en: "Chooses a suitable data type for each field." }
        ],
        ngonNgu: [
          { vi: "Dùng because, references, belongs to để giải thích thiết kế.", en: "Uses because, references and belongs to to explain a design." },
          { vi: "Dùng đúng redundancy, primary key, foreign key, unique.", en: "Uses redundancy, primary key, foreign key and unique correctly." }
        ],
        exit: [
          { vi: "Viết cấu trúc hai bảng tinh và huyen, chỉ rõ khoá.", en: "Write the structure of tables tinh and huyen and mark the keys." },
          { vi: "Vì sao không đặt AUTO_INCREMENT cho khoá ngoài?", en: "Why don't we use AUTO_INCREMENT for a foreign key?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: từ danh sách đến các bảng", en: "Warm-up: from a list to tables" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy cần một quy trình để đi từ danh sách tới các bảng.", en: "Know the objectives; meet the key words; see that we need a process to get from a list to tables." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ý kiến của nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["How do we get from one long list to the tables of Lesson 13?", "Làm sao đi từ một danh sách dài tới các bảng ở Bài 13?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["What should we do first?", "Việc đầu tiên là gì?"]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["Put the steps in order.", "Sắp xếp các bước theo thứ tự."]] },
          ketLuan: { vi: "GV dẫn vào bài: năm bước thiết kế.", en: "T leads in: five design steps.", noi: [["Five steps today.", "Hôm nay có năm bước."]] }
        } },
      { ten: { vi: "Bước 1–3: xem xét bài toán, tạo lập bảng, tách bảng", en: "Steps 1–3: study, make a table, split it" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Lập được bảng ban đầu, chọn khoá chính; phát hiện dư thừa và tách bảng.", en: "Make the first table and choose its primary key; find redundancy and split the table." },
        noiDung: { vi: "Nhiệm vụ và năm bước; danh sách 10 bản thu âm; bảng banthuam ban đầu; chương trình đếm dư thừa; bốn bảng sau khi tách; Đúng/Sai.", en: "The task and five steps; the 10-recording list; the first banthuam table; the redundancy program; the four tables after splitting; true/false." },
        sanPham: { vi: "Bảng ban đầu; bốn bảng của nhóm; kết quả chương trình.", en: "The first table; the groups' four tables; the program output." },
        toChuc: {
          chuyenGiao: { vi: "GV giao nhiệm vụ (slide 7), hướng dẫn Bước 1–2 (slide 8), giao chạy chương trình (slide 9), hướng dẫn Bước 3 (slide 10).", en: "T sets the task (slide 7), guides Steps 1–2 (slide 8), sets the program (slide 9) and guides Step 3 (slide 10).", noi: [["Which names are repeated in the list?", "Tên nào bị lặp lại trong danh sách?"]] },
          thucHien: { vi: "HS chạy chương trình đổi tên; nhóm vẽ bốn bảng trên giấy A3.", en: "Ss run the rename program; groups draw the four tables on A3 paper.", noi: [["Draw the four tables with their fields.", "Vẽ bốn bảng cùng các trường."]] },
          baoCao: { vi: "Nhóm dán thiết kế; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups display their designs; the class plays true/false (slide 11).", noi: [["Read recording 9 from the tables.", "Đọc bản thu âm số 9 từ các bảng."]] },
          ketLuan: { vi: "GV chốt: thêm idBanthuam làm khoá chính; tách thành nhacsi, casi, bannhac, banthuam để mỗi tên chỉ ghi một lần.", en: "T concludes: add idBanthuam as the primary key; split into nhacsi, casi, bannhac and banthuam so each name is stored once.", noi: [["Store each name once.", "Mỗi tên chỉ ghi một lần."]] }
        } },
      { ten: { vi: "Bước 4–5: các loại khoá và kiểu dữ liệu", en: "Steps 4–5: keys and data types" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Xác định được khoá chính, khoá ngoài, khoá cấm trùng lặp; chọn kiểu dữ liệu; vận dụng cho bài toán mới.", en: "Find the primary, foreign and unique keys; choose data types; apply them to a new problem." },
        noiDung: { vi: "Bảng ba loại khoá và minh hoạ liên kết; chương trình kiểm tra khoá với SQLite; kiểu dữ liệu và câu CREATE TABLE; luyện tập, vận dụng; AI.", en: "The three-key table and the link diagram; the SQLite key-check program; data types and CREATE TABLE; practice and application; AI." },
        sanPham: { vi: "Kết quả chương trình; thiết kế tinh – huyen của nhóm.", en: "The program output; the groups' tinh–huyen design." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng ba loại khoá (slide 12), giao chạy chương trình (slide 13), giảng kiểu dữ liệu (slide 14), giao luyện tập – vận dụng (slide 15), bàn về AI (slide 16).", en: "T explains the three keys (slide 12), sets the program (slide 13), explains data types (slide 14), sets the practice and application (slide 15) and discusses AI (slide 16).", noi: [["Which pair of fields must be unique in bannhac?", "Cặp trường nào phải cấm trùng trong bannhac?"]] },
          thucHien: { vi: "HS thử nhập bản nhạc trùng, nhạc sĩ không tồn tại; nhóm thiết kế CSDL tỉnh – huyện.", en: "Ss try entering a duplicate song and a composer that does not exist; groups design the province–district database.", noi: [["Try Tinh ca;3, then Tinh ca;2, then Bai moi;9.", "Thử Tình ca;3, rồi Tình ca;2, rồi Bài mới;9."]] },
          baoCao: { vi: "Nhóm trình bày thiết kế tỉnh – huyện bằng tiếng Anh.", en: "Groups present the province–district design in English.", noi: [["idTinh in huyen references tinh.", "idTinh trong huyen tham chiếu tới tinh."]] },
          ketLuan: { vi: "GV chốt: khoá chính INT AUTO_INCREMENT; khoá ngoài INT không tự tăng; UNIQUE cho cặp (tên, mã cha) khi tên có thể trùng.", en: "T concludes: primary keys INT AUTO_INCREMENT; foreign keys INT without it; UNIQUE on the pair (name, parent id) when names may repeat.", noi: [["Primary keys count; foreign keys point.", "Khoá chính tự đếm; khoá ngoài chỉ tới."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ TABLE.", en: "A 6-box game; the TABLE crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá TABLE.", en: "Mystery box answers; the keyword TABLE." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; hoàn thiện thiết kế tỉnh – huyện (hoặc xã – tỉnh); chuẩn bị Bài 19.", en: "Key points; finish the province–district (or commune–province) design; preparing for Lesson 19." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 19 (slide 20).", en: "T comments and asks Ss to prepare Lesson 19 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 6. Thực hành tạo và khai thác cơ sở dữ liệu", en: "Topic 6. Practice: creating and using a database" },
      tieu: { vi: "Bài 18. Thực hành xác định cấu trúc bảng và các trường khoá", en: "Lesson 18. Practice: deciding table structures and key fields" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (PPCT ghi 3 tiết)", en: "Time: 2 periods (the school plan lists 3)" } }
      ],
      giang: [
        ["Good morning, class. Today we are database designers.", "Chào cả lớp. Hôm nay ta làm người thiết kế CSDL."],
        ["Lesson 18: deciding table structures and key fields for a music website.", "Bài 18: Xác định cấu trúc bảng và các trường khoá cho một website âm nhạc."]
      ],
      lenh: [["Open your textbooks to page 86, please.", "Các em mở sách trang 86."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Xác định được các bảng dữ liệu cho một CSDL cụ thể.", en: "Decide the tables for a real database." },
          { vi: "Xác định được cấu trúc bảng: tên bảng, các trường, kiểu dữ liệu.", en: "Decide each table's structure: name, fields, data types." },
          { vi: "Xác định được khoá chính, khoá ngoài, khoá cấm trùng lặp.", en: "Decide the primary key, foreign keys and unique keys." }
        ] }
      ],
      giang: [["A good design now saves a lot of trouble later.", "Thiết kế tốt bây giờ đỡ rất nhiều rắc rối về sau."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Phân tích dữ liệu thực tế, tổ chức thành các bảng; thử khoá và ràng buộc trên CSDL SQLite trong trang.", en: "Analyse real data and organise it into tables; test keys and constraints on an SQLite database in the page." }],
            [{ vi: "AI", en: "AI" }, { vi: "Nhờ AI gợi ý thiết kế bảng, rồi tự kiểm tra dư thừa và khoá.", en: "Ask AI to suggest a table design, then check redundancy and keys yourself." }]
          ] } }
      ],
      giang: [["You will design first, then test your design with code.", "Các em thiết kế trước, rồi thử thiết kế bằng chương trình."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["redundancy", "/rɪˈdʌndənsi/", "sự dư thừa"],
            ["consistent", "/kənˈsɪstənt/", "nhất quán"],
            ["primary key", "/ˈpraɪməri kiː/", "khoá chính"],
            ["foreign key", "/ˈfɒrən kiː/", "khoá ngoài"],
            ["reference", "/ˈrefrəns/", "tham chiếu"],
            ["unique", "/juˈniːk/", "duy nhất, cấm trùng lặp"],
            ["data type", "/ˈdeɪtə taɪp/", "kiểu dữ liệu"],
            ["auto-increment", "/ˌɔːtəʊ ˈɪŋkrəmənt/", "tự động tăng"]
          ] } }
      ],
      tu: [["redundancy", "/rɪˈdʌndənsi/", "sự dư thừa"], ["reference", "/ˈrefrəns/", "tham chiếu"]],
      giang: [["Foreign: FOR-eign, the g is silent. Unique: you-NEEK.", "Foreign: chữ g câm. Unique nhấn âm sau."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Từ danh sách đến các bảng", en: "From a list to tables" },
      khoi: [
        { p: { vi: "Ở Bài 13, CSDL âm nhạc gồm nhiều bảng thay vì một bảng chứa đầy đủ thông tin mỗi bản thu âm. Từ yêu cầu quản lí danh sách bản thu âm (tên bản nhạc, nhạc sĩ, ca sĩ), làm thế nào để đi đến các bảng đó?", en: "In Lesson 13, the music database had several tables instead of one big table. Starting from a list of recordings (song, composer, singer), how do we get to those tables?" } },
        { so: [
          { vi: "Xem bài toán cần lưu gì.", en: "See what must be stored." },
          { vi: "Lập bảng ban đầu, chọn khoá chính.", en: "Make a first table and choose a primary key." },
          { vi: "Tìm chỗ lặp lại, tách bảng.", en: "Find repeats and split the table." },
          { vi: "Xác định các khoá.", en: "Decide the keys." },
          { vi: "Chọn kiểu dữ liệu.", en: "Choose data types." }
        ] }
      ],
      giang: [["Like building a house: first the plan, then the rooms, then the doors between them.", "Như xây nhà: bản vẽ trước, rồi các phòng, rồi cửa nối giữa các phòng."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["redundancy", "dư thừa"],
          ["primary key", "khoá chính"],
          ["foreign key", "khoá ngoài"],
          ["unique", "cấm trùng lặp"],
          ["data type", "kiểu dữ liệu"],
          ["auto-increment", "tự động tăng"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Nhiệm vụ", en: "Period 1 · 1. The task" },
      tieu: { vi: "Thiết kế CSDL cho website âm nhạc", en: "Designing the database for a music website" },
      khoi: [
        { p: { vi: "Website lưu các bản thu âm; mỗi bản thu âm là một bản nhạc (của một nhạc sĩ) do một ca sĩ thể hiện. Xác định các bảng, cấu trúc và các trường khoá.", en: "The website stores recordings; each recording is a song (by one composer) sung by one singer. Decide the tables, their structure and the key fields." } },
        { bang: {
          dau: [{ vi: "Bước", en: "Step" }, { vi: "Việc cần làm", en: "What to do" }],
          hang: [
            [{ vi: "1. Xem xét bài toán", en: "1. Study the problem" }, { vi: "Ghi lại các thông tin cần có trong CSDL", en: "Write down the information the database needs" }],
            [{ vi: "2. Tạo lập bảng", en: "2. Make a table" }, { vi: "Đặt tên bảng, tên trường, chọn khoá chính", en: "Name the table and fields, choose a primary key" }],
            [{ vi: "3. Tổ chức lại", en: "3. Reorganise" }, { vi: "Tách bảng để hạn chế dư thừa, trùng lặp", en: "Split tables to reduce redundancy" }],
            [{ vi: "4. Các loại khoá", en: "4. Keys" }, { vi: "Khoá chính, khoá ngoài, khoá cấm trùng lặp", en: "Primary, foreign and unique keys" }],
            [{ vi: "5. Kiểu dữ liệu", en: "5. Data types" }, { vi: "Kiểu dữ liệu cho từng trường", en: "A data type for each field" }]
          ] } }
      ],
      giang: [["Five steps. Today we follow them one by one with the music example.", "Năm bước. Hôm nay ta làm lần lượt với ví dụ âm nhạc."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Bước 1–2", en: "Period 1 · Steps 1–2" },
      tieu: { vi: "Xem xét bài toán và tạo lập bảng", en: "Studying the problem and making a table" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "STT", en: "No." }, { vi: "Bản nhạc", en: "Song" }, { vi: "Nhạc sĩ", en: "Composer" }, { vi: "Ca sĩ", en: "Singer" }],
            hang: [
              ["1", "Du kích sông Thao", "Đỗ Nhuận", "Doãn Tần"],
              ["2", "Trường ca sông Lô", "Văn Cao", "Lê Dung"],
              ["3", "Tình ca", "Hoàng Việt", "Trần Khánh"],
              ["4", "Xa khơi", "Nguyễn Tài Tuệ", "Tân Nhàn"],
              ["5", "Việt Nam quê hương tôi", "Đỗ Nhuận", "Quốc Hương"],
              ["6", "Tiến về Hà Nội", "Văn Cao", "Doãn Tần"],
              ["7", "Nhạc rừng", "Hoàng Việt", "Quốc Hương"],
              ["8", "Tiếng hát giữa rừng Pắc Bó", "Nguyễn Tài Tuệ", "Lê Dung"],
              ["9", "Trường ca sông Lô", "Văn Cao", "Trần Khánh"],
              ["10", "Tiến về Hà Nội", "Văn Cao", "Quốc Hương"]
            ] } }],
          [{ ds: [
            { vi: "Bước 1: mỗi bản thu âm cần tên bản nhạc, tên nhạc sĩ, tên ca sĩ.", en: "Step 1: each recording needs the song title, composer name and singer name." },
            { vi: "Bước 2: `banthuam(idBanthuam, tenBannhac, tenNhacsi, tenCasi)` – tên viết không dấu, không khoảng trắng.", en: "Step 2: `banthuam(idBanthuam, tenBannhac, tenNhacsi, tenCasi)` – names without accents or spaces." },
            { vi: "Không trường nào có giá trị không trùng (“Trường ca sông Lô” 2 lần, “Văn Cao” 4 lần) nên thêm **idBanthuam** làm khoá chính.", en: "No field has values that never repeat (one song twice, Van Cao four times), so we add **idBanthuam** as the primary key." }
          ] }]
        ] }
      ],
      giang: [["We add idBanthuam because no other field is always different.", "Ta thêm idBanthuam vì không trường nào luôn khác nhau."]],
      hoiGV: [["Find the names that are repeated.", "Tìm các tên bị lặp lại.", "Văn Cao 4 lần; Đỗ Nhuận, Hoàng Việt, Nguyễn Tài Tuệ mỗi người 2 lần; ca sĩ và tên bản nhạc cũng lặp."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: dư thừa dữ liệu gây phiền thế nào? (Python)", en: "Hands-on: why is redundancy a problem? (Python)" },
      khoi: [
        { so: [
          { vi: "Chương trình có hai cách lưu: một bảng duy nhất (10 dòng) và cách tách bảng (mỗi nhạc sĩ một dòng).", en: "The program stores the data two ways: one single table (10 rows) and split tables (one row per composer)." },
          { vi: "Gõ tên một nhạc sĩ cần sửa (ví dụ đổi cách viết). Chương trình đếm phải sửa bao nhiêu dòng ở mỗi cách.", en: "Type a composer whose name must be changed. The program counts how many rows must be edited in each design." }
        ] },
        { py: "ds = [(\"Du kích sông Thao\", \"Đỗ Nhuận\", \"Doãn Tần\"), (\"Trường ca sông Lô\", \"Văn Cao\", \"Lê Dung\"),\n      (\"Tình ca\", \"Hoàng Việt\", \"Trần Khánh\"), (\"Xa khơi\", \"Nguyễn Tài Tuệ\", \"Tân Nhàn\"),\n      (\"Việt Nam quê hương tôi\", \"Đỗ Nhuận\", \"Quốc Hương\"), (\"Tiến về Hà Nội\", \"Văn Cao\", \"Doãn Tần\"),\n      (\"Nhạc rừng\", \"Hoàng Việt\", \"Quốc Hương\"), (\"Tiếng hát giữa rừng Pắc Bó\", \"Nguyễn Tài Tuệ\", \"Lê Dung\"),\n      (\"Trường ca sông Lô\", \"Văn Cao\", \"Trần Khánh\"), (\"Tiến về Hà Nội\", \"Văn Cao\", \"Quốc Hương\")]\n\n# Cách tách bảng: mỗi nhạc sĩ chỉ ghi một lần trong bảng nhacsi\nnhacsi = {}\nfor _, ns, _ in ds:\n    if ns not in nhacsi:\n        nhacsi[ns] = len(nhacsi) + 1\nprint(\"Composer names stored - one table:\", len(ds), \"| split tables:\", len(nhacsi))\n\nten = input(\"Composer to rename: \").strip()\nmot_bang = sum(1 for _, ns, _ in ds if ns == ten)\nif mot_bang == 0:\n    print(\"No composer called\", ten)\nelse:\n    print(\"One table: edit\", mot_bang, \"rows - forget one and the data is inconsistent!\")\n    print(\"Split tables: edit 1 row in nhacsi (idNhacsi =\", str(nhacsi[ten]) + \")\")", vao: "Văn Cao" },
        { hoi: { cau: { vi: "Nếu chỉ sửa 3 trong 4 dòng có “Văn Cao” thì sao?", en: "What if we change only 3 of the 4 rows with Van Cao?" }, chon: [{ vi: "Không sao", en: "Nothing happens" }, { vi: "Dữ liệu không nhất quán: một người hai tên", en: "The data is inconsistent: one person, two names" }, { vi: "Bảng bị xoá", en: "The table is deleted" }], dung: 1, giai: { vi: "Đó là tác hại của dư thừa dữ liệu.", en: "That is the danger of redundancy." } } }
      ],
      giang: [["Redundancy wastes space, and worse, it makes data inconsistent.", "Dư thừa tốn chỗ, tệ hơn là làm dữ liệu không nhất quán."]],
      lenh: [["Try Văn Cao, then Hoàng Việt.", "Thử Văn Cao, rồi Hoàng Việt."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · Bước 3. Tổ chức lại bảng", en: "Period 1 · Step 3. Reorganising" },
      tieu: { vi: "Tách thành bốn bảng", en: "Splitting into four tables" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "`nhacsi(idNhacsi, tenNhacsi)` – danh sách nhạc sĩ.", en: "`nhacsi(idNhacsi, tenNhacsi)` – composers." },
            { vi: "`casi(idCasi, tenCasi)` – danh sách ca sĩ.", en: "`casi(idCasi, tenCasi)` – singers." },
            { vi: "`bannhac(idBannhac, tenBannhac, idNhacsi)` – bản nhạc và nhạc sĩ sáng tác.", en: "`bannhac(idBannhac, tenBannhac, idNhacsi)` – songs and their composers." },
            { vi: "`banthuam(idBanthuam, idBannhac, idCasi)` – mỗi bản thu âm là một bản nhạc do một ca sĩ thể hiện.", en: "`banthuam(idBanthuam, idBannhac, idCasi)` – each recording is one song sung by one singer." }
          ] }],
          [{ bang: {
            dau: [{ vi: "idBanthuam", en: "idBanthuam" }, { vi: "idBannhac", en: "idBannhac" }, { vi: "idCasi", en: "idCasi" }],
            hang: [["1", "1", "5"], ["2", "2", "2"], ["…", "…", "…"], ["9", "2", "1"], ["10", "6", "4"]]
          } }]
        ] },
        { p: { vi: "Đọc bản thu âm 9: idBannhac = 2 (Trường ca sông Lô, idNhacsi = 2 là Văn Cao), idCasi = 1 (Trần Khánh). Nay “Văn Cao” chỉ còn ghi một lần.", en: "Read recording 9: idBannhac = 2 (Truong ca song Lo, idNhacsi = 2 is Van Cao), idCasi = 1 (Tran Khanh). Now Van Cao is written only once." } }
      ],
      giang: [["Each table manages one kind of thing. Other tables point to it by its id.", "Mỗi bảng quản lí một loại đối tượng. Bảng khác chỉ tới nó bằng mã số."]],
      hoiGV: [["Read recording 10 from the tables.", "Đọc bản thu âm 10 từ các bảng.", "idBannhac = 6 (Tiến về Hà Nội, Văn Cao), idCasi = 4 (Quốc Hương)."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Dư thừa dữ liệu có thể làm dữ liệu không nhất quán.", en: "Redundancy can make data inconsistent.", dung: true },
          { vi: "tenNhacsi là khoá chính tốt cho bảng nhacsi.", en: "tenNhacsi is a good primary key for nhacsi.", dung: false, giai: { vi: "Có thể có hai nhạc sĩ trùng tên; dùng idNhacsi.", en: "Two composers may share a name; use idNhacsi." } },
          { vi: "Sau khi tách, bảng banthuam chỉ chứa mã số.", en: "After splitting, banthuam only holds id numbers.", dung: true },
          { vi: "Tên bảng trong MySQL nên có dấu và khoảng trắng.", en: "Table names in MySQL should have accents and spaces.", dung: false, giai: { vi: "Viết không dấu, không khoảng trắng.", en: "No accents, no spaces." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · Bước 4. Các loại khoá", en: "Period 2 · Step 4. Keys" },
      tieu: { vi: "Khoá chính, khoá ngoài, khoá cấm trùng lặp", en: "Primary, foreign and unique keys" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai18/tin11-h18-1.svg", alt: "Các bảng của CSDL âm nhạc và các liên kết khoá", chu: { vi: "Minh hoạ: các bảng và liên kết khoá", en: "Illustration: the tables and key links" } }],
          [{ bang: {
            dau: [{ vi: "Khoá", en: "Key" }, { vi: "Trong CSDL âm nhạc", en: "In the music database" }],
            hang: [
              [{ vi: "Khoá chính: không trùng, không trống", en: "Primary key: no repeats, never empty" }, { vi: "idNhacsi, idCasi, idBannhac, idBanthuam", en: "idNhacsi, idCasi, idBannhac, idBanthuam" }],
              [{ vi: "Khoá ngoài: tham chiếu khoá chính bảng khác", en: "Foreign key: references another table's primary key" }, { vi: "idNhacsi (bannhac) → nhacsi; idBannhac, idCasi (banthuam) → bannhac, casi", en: "idNhacsi (bannhac) → nhacsi; idBannhac, idCasi (banthuam) → bannhac, casi" }],
              [{ vi: "Khoá cấm trùng lặp (UNIQUE)", en: "Unique key" }, { vi: "Cặp (tenBannhac, idNhacsi) của bannhac", en: "The pair (tenBannhac, idNhacsi) in bannhac" }]
            ] } }]
        ] },
        { p: { vi: "Hai nhạc sĩ có thể đặt tên bài giống nhau nên tenBannhac riêng được trùng; một nhạc sĩ không có hai bài cùng tên nên **cặp** không được trùng.", en: "Two composers may use the same title, so tenBannhac alone may repeat; one composer has no two songs with the same title, so the **pair** must not repeat." } }
      ],
      giang: [["idCasi in banthuam references idCasi in casi.", "idCasi trong banthuam tham chiếu tới idCasi trong casi."]],
      hoiGV: [["Why not UNIQUE on tenBannhac alone?", "Vì sao không đặt UNIQUE riêng cho tenBannhac?", "Sẽ không lưu được hai bài khác nhau trùng tên của hai nhạc sĩ khác nhau."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: thử các khoá với SQLite (Python)", en: "Hands-on: testing the keys with SQLite (Python)" },
      khoi: [
        { so: [
          { vi: "Chương trình tạo bảng nhacsi và bannhac có khoá chính tự tăng, khoá ngoài và UNIQUE (tenBannhac, idNhacsi).", en: "The program makes nhacsi and bannhac with an auto-increment primary key, a foreign key and UNIQUE (tenBannhac, idNhacsi)." },
          { vi: "Gõ: tên bản nhạc;mã nhạc sĩ. Thử `Tình ca;3` (trùng), `Tình ca;2` (khác nhạc sĩ), `Bài mới;9` (nhạc sĩ không có). Lần đầu có thể chờ vài giây.", en: "Type: title;composer id. Try the song Tinh ca with composer 3 (duplicate), with composer 2 (another composer), then a new song with composer 9 (no such composer). Type the title with accents, as in the Vietnamese line. The first run may take a few seconds." }
        ] },
        { py: "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"PRAGMA foreign_keys = ON\")\ndb.execute(\"CREATE TABLE nhacsi (idNhacsi INTEGER PRIMARY KEY AUTOINCREMENT, tenNhacsi VARCHAR(255) NOT NULL)\")\ndb.execute(\"\"\"CREATE TABLE bannhac (\n    idBannhac INTEGER PRIMARY KEY AUTOINCREMENT,\n    tenBannhac VARCHAR(255) NOT NULL,\n    idNhacsi INT NOT NULL,\n    UNIQUE (tenBannhac, idNhacsi),\n    FOREIGN KEY (idNhacsi) REFERENCES nhacsi (idNhacsi))\"\"\")\nfor ten in [\"Đỗ Nhuận\", \"Văn Cao\", \"Hoàng Việt\", \"Nguyễn Tài Tuệ\"]:\n    db.execute(\"INSERT INTO nhacsi (tenNhacsi) VALUES (?)\", (ten,))   # id tự tăng\nfor bai, ns in [(\"Du kích sông Thao\", 1), (\"Trường ca sông Lô\", 2), (\"Tình ca\", 3)]:\n    db.execute(\"INSERT INTO bannhac (tenBannhac, idNhacsi) VALUES (?, ?)\", (bai, ns))\n\nbai, ns = input(\"title;composer id: \").split(\";\")\ntry:\n    cur = db.execute(\"INSERT INTO bannhac (tenBannhac, idNhacsi) VALUES (?, ?)\", (bai.strip(), int(ns)))\n    print(\"Accepted. New idBannhac (auto-increment):\", cur.lastrowid)\nexcept sqlite3.IntegrityError as loi:\n    if \"UNIQUE\" in str(loi):\n        print(\"Rejected: this composer already has a song with that title (UNIQUE).\")\n    else:\n        print(\"Rejected: composer\", ns.strip(), \"does not exist (FOREIGN KEY).\")\nfor dong in db.execute(\"SELECT idBannhac, tenBannhac, idNhacsi FROM bannhac\"):\n    print(dong)", vao: "Tình ca;3" },
        { hoi: { cau: { vi: "Nhập `Tình ca;2` thì sao?", en: "What happens with Tinh ca and composer 2?" }, chon: [{ vi: "Bị từ chối vì trùng tên", en: "Rejected: same title" }, { vi: "Được nhận, idBannhac = 4", en: "Accepted, idBannhac = 4" }, { vi: "Bị từ chối vì khoá ngoài", en: "Rejected: foreign key" }], dung: 1, giai: { vi: "Cặp (Tình ca, 2) chưa có; nhạc sĩ 2 tồn tại; id tự tăng thành 4.", en: "The pair (Tinh ca, 2) is new; composer 2 exists; the id becomes 4." } } }
      ],
      giang: [["The DBMS guards the rules for us. That is why we declare keys.", "Hệ QTCSDL canh giữ quy tắc thay ta. Vì vậy phải khai báo khoá."]],
      lenh: [["Try all three inputs.", "Thử cả ba dữ liệu vào."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Bước 5. Kiểu dữ liệu", en: "Period 2 · Step 5. Data types" },
      tieu: { vi: "Kiểu dữ liệu của các trường", en: "Data types of the fields" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Trường", en: "Field" }, { vi: "Kiểu", en: "Type" }, { vi: "Vì sao", en: "Why" }],
            hang: [
              [{ vi: "Khoá chính (id…)", en: "Primary keys (id…)" }, "INT, AUTO_INCREMENT", { vi: "Tự tăng 1, 2, 3…, không cần nhập, luôn không trùng", en: "Counts 1, 2, 3… by itself, never repeats" }],
              [{ vi: "Khoá ngoài", en: "Foreign keys" }, "INT", { vi: "Cùng kiểu khoá chính được tham chiếu; không tự tăng", en: "Same type as the referenced key; no auto-increment" }],
              [{ vi: "tenNhacsi, tenCasi, tenBannhac", en: "tenNhacsi, tenCasi, tenBannhac" }, "VARCHAR(255)", { vi: "Xâu dài thay đổi, tối đa 255 kí tự", en: "Text of up to 255 characters" }]
            ] } },
          { p: { vi: "Kiểu khác: DATE ('2007-06-15'), CHAR(n), FLOAT/DECIMAL, TEXT.", en: "Other types: DATE ('2007-06-15'), CHAR(n), FLOAT/DECIMAL, TEXT." } }],
          [{ ds: [
            { vi: "`CREATE TABLE bannhac (`", en: "`CREATE TABLE bannhac (`" },
            { vi: "`  idBannhac INT NOT NULL AUTO_INCREMENT,`", en: "`  idBannhac INT NOT NULL AUTO_INCREMENT,`" },
            { vi: "`  tenBannhac VARCHAR(255) NOT NULL,`", en: "`  tenBannhac VARCHAR(255) NOT NULL,`" },
            { vi: "`  idNhacsi INT NOT NULL,`", en: "`  idNhacsi INT NOT NULL,`" },
            { vi: "`  PRIMARY KEY (idBannhac), UNIQUE (tenBannhac, idNhacsi),`", en: "`  PRIMARY KEY (idBannhac), UNIQUE (tenBannhac, idNhacsi),`" },
            { vi: "`  FOREIGN KEY (idNhacsi) REFERENCES nhacsi (idNhacsi));`", en: "`  FOREIGN KEY (idNhacsi) REFERENCES nhacsi (idNhacsi));`" },
            { vi: "Bài 19–20 khai báo bằng giao diện HeidiSQL; bảng được tham chiếu (nhacsi, casi) phải tạo trước.", en: "Lessons 19–20 declare this in HeidiSQL; referenced tables (nhacsi, casi) must be created first." }
          ] }]
        ] }
      ],
      giang: [["Primary keys count by themselves; foreign keys copy a value that already exists.", "Khoá chính tự đếm; khoá ngoài chép một giá trị đã có."]],
      hoiGV: [["Why is AUTO_INCREMENT wrong for a foreign key?", "Vì sao đặt AUTO_INCREMENT cho khoá ngoài là sai?", "Khoá ngoài phải nhận đúng giá trị khoá chính của bảng được tham chiếu, không tự tăng."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Mở rộng CSDL và thiết kế bài toán mới", en: "Extending the database and designing a new one" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Nhạc sĩ, ca sĩ có thể trùng tên: thêm `ngaysinh DATE` vào nhacsi, casi; đặt UNIQUE cho cặp (tên, ngaysinh).", en: "Composers or singers may share names: add `ngaysinh DATE` to nhacsi and casi; make the pair (name, ngaysinh) unique." },
            { vi: "Quản lí nơi sinh: cách đơn giản thêm `noisinh VARCHAR(255)`; cách tốt hơn tạo bảng `tinh(idTinh, tenTinh)` và thêm khoá ngoài idTinh.", en: "Birthplace: simply add `noisinh VARCHAR(255)`; better, create `tinh(idTinh, tenTinh)` and add the foreign key idTinh." }
          ] }],
          [{ ds: [
            { vi: "Vận dụng: quản lí quận/huyện của các tỉnh (dữ liệu SGK trước năm 2025; nay có thể làm với xã/phường – tỉnh).", en: "Application: districts of provinces (textbook data before 2025; now you can use communes and provinces)." },
            { vi: "`tinh(idTinh, tenTinh)` · `huyen(idHuyen, tenHuyen, idTinh)`", en: "`tinh(idTinh, tenTinh)` · `huyen(idHuyen, tenHuyen, idTinh)`" },
            { vi: "Khoá ngoài: idTinh (huyen) → tinh. Tên huyện trùng ở tỉnh khác (An Lão, Châu Thành) nên UNIQUE là cặp (tenHuyen, idTinh).", en: "Foreign key: idTinh (huyen) → tinh. District names repeat in different provinces (An Lao, Chau Thanh), so UNIQUE is the pair (tenHuyen, idTinh)." }
          ] }]
        ] }
      ],
      giang: [["Same pattern as the music database: a parent table and a child table with a foreign key.", "Cùng mẫu với CSDL âm nhạc: bảng cha và bảng con có khoá ngoài."]],
      hoiGV: [["What data type is ngaysinh?", "ngaysinh có kiểu gì?", "DATE, dạng năm-tháng-ngày."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI thiết kế bảng giúp em?", en: "Can AI design tables for you?" },
      khoi: [
        { ds: [
          { vi: "Có thể yêu cầu AI: “Thiết kế các bảng cho CSDL thư viện trường”. AI thường đưa ra bảng, trường, khoá khá hợp lí.", en: "You can ask AI: “Design the tables for a school library database”. AI often suggests sensible tables, fields and keys." },
          { vi: "Kiểm tra lại theo năm bước: còn dư thừa không? Khoá chính có thật không trùng? Khoá ngoài trỏ đúng bảng? UNIQUE đặt đúng chỗ?", en: "Check with the five steps: any redundancy left? Is each primary key really unique? Do foreign keys point to the right tables? Is UNIQUE in the right place?" }
        ] },
        { hoi: { cau: { vi: "AI đề xuất bảng `sach(tenSach PRIMARY KEY, tacGia, nhaXuatBan)`. Em nhận xét gì?", en: "AI suggests `sach(tenSach PRIMARY KEY, tacGia, nhaXuatBan)`. What do you say?" }, chon: [{ vi: "Hoàn hảo", en: "Perfect" }, { vi: "Tên sách có thể trùng; nên thêm idSach làm khoá chính, tách bảng tác giả", en: "Titles can repeat; add idSach as the primary key and split authors" }, { vi: "Xoá bảng", en: "Delete the table" }], dung: 1, giai: { vi: "Hai sách khác nhau có thể cùng tên; tên tác giả lặp lại nhiều lần.", en: "Two books may share a title; author names repeat many times." } } }
      ],
      giang: [["AI drafts, you check. The five steps are your checklist.", "AI soạn nháp, em kiểm tra. Năm bước là danh sách kiểm tra của em."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể năm bước xác định cấu trúc bảng.", en: "Name the five steps for deciding table structures." }, dap: { vi: "Xem xét bài toán; tạo lập bảng; tổ chức lại (tách bảng); xác định các khoá; xác định kiểu dữ liệu.", en: "Study the problem; make a table; reorganise (split); decide keys; decide data types." } },
          { cau: { vi: "Khoá ngoài của bảng bannhac là trường nào?", en: "Which field is the foreign key of bannhac?" }, chon: [{ vi: "idBannhac", en: "idBannhac" }, { vi: "idNhacsi", en: "idNhacsi" }, { vi: "tenBannhac", en: "tenBannhac" }], dung: 1, dap: { vi: "idNhacsi, tham chiếu tới nhacsi.", en: "idNhacsi, referencing nhacsi." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Nêu hai lợi ích của việc tách bảng.", en: "Give two benefits of splitting tables." }, dap: { vi: "Hạn chế dư thừa; nhất quán, dễ sửa (hoặc hạn chế sai sót, dễ mở rộng).", en: "Less redundancy; consistent and easy to edit (or fewer errors, easy to extend)." } },
          { cau: { vi: "Kiểu dữ liệu nào cho khoá chính idCasi?", en: "Which data type for the primary key idCasi?" }, dap: { vi: "INT, AUTO_INCREMENT.", en: "INT with AUTO_INCREMENT." } },
          { cau: { vi: "Vì sao không chọn tenNhacsi làm khoá chính?", en: "Why not use tenNhacsi as the primary key?" }, dap: { vi: "Có thể trùng tên; tên dài và có thể phải sửa.", en: "Names may repeat; they are long and may change." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "TABLE", hang: [
          { dap: "INT", vt: 2, goiY: { vi: "Kiểu số nguyên của các trường id.", en: "The whole-number type of the id fields." } },
          { dap: "VARCHAR", vt: 1, goiY: { vi: "Kiểu xâu có độ dài thay đổi.", en: "The type for text of varying length." } },
          { dap: "BANTHUAM", vt: 0, goiY: { vi: "Tên bảng bản thu âm.", en: "The name of the recordings table." } },
          { dap: "LINK", vt: 0, goiY: { vi: "Liên kết: khoá ngoài tạo ra … giữa các bảng.", en: "A foreign key makes a … between tables." } },
          { dap: "DATE", vt: 3, goiY: { vi: "Kiểu ngày tháng, dùng cho ngày sinh.", en: "The type for a birthday." } }
        ], loiKet: { vi: "TABLE – mỗi bảng quản lí một loại đối tượng.", en: "TABLE – each table manages one kind of thing." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Năm bước: xem xét bài toán → tạo lập bảng → tách bảng hạn chế dư thừa → xác định khoá → xác định kiểu dữ liệu.", en: "Five steps: study the problem → make a table → split to reduce redundancy → decide keys → decide data types." },
          { vi: "Khoá chính phân biệt từng bản ghi; khoá ngoài tham chiếu khoá chính bảng khác; UNIQUE ngăn trùng giá trị của trường (nhóm trường) không phải khoá chính.", en: "A primary key identifies each row; a foreign key references another table's primary key; UNIQUE stops repeated values in non-key fields." },
          { vi: "Khoá chính INT AUTO_INCREMENT; khoá ngoài INT; tên VARCHAR(255).", en: "Primary keys INT AUTO_INCREMENT; foreign keys INT; names VARCHAR(255)." }
        ] },
        { so: [
          { vi: "Hoàn thiện thiết kế tinh – huyen (hoặc xã/phường – tỉnh) với đủ khoá và kiểu dữ liệu.", en: "Finish the tinh–huyen (or commune–province) design with all keys and data types." },
          { vi: "Hoàn thành Worksheet 18.", en: "Finish Worksheet 18." },
          { vi: "Chuẩn bị Bài 19. Thực hành tạo lập cơ sở dữ liệu và các bảng.", en: "Prepare for Lesson 19. Practice: creating a database and its tables." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 19. Thực hành tạo lập cơ sở dữ liệu và các bảng.", en: "See you in Lesson 19. Practice: creating a database and its tables." } }],
      giang: [["Thank you, everyone. Next time we build these tables in HeidiSQL.", "Cảm ơn cả lớp. Lần sau ta dựng các bảng này trong HeidiSQL."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What is the problem with keeping all music data in one big list?", "Lưu mọi dữ liệu nhạc trong một danh sách lớn có vấn đề gì?", "Data is repeated and may become inconsistent (lặp, dễ không nhất quán)."]]}, "7": {"g": [["Designing a database starts by studying what data the website needs.", "Thiết kế CSDL bắt đầu bằng tìm hiểu website cần dữ liệu gì."]], "t": [["design", "/dɪˈzaɪn/", "thiết kế"], ["recording", "/rɪˈkɔːdɪŋ/", "bản thu âm"]]}, "8": {"l": [["Find the data that repeats in the table.", "Tìm dữ liệu bị lặp trong bảng."]]}, "9": {"q": [["If a composer's name is misspelled in one row, what happens?", "Nếu tên nhạc sĩ gõ sai ở một hàng, điều gì xảy ra?", "Searches miss that row; data is inconsistent (tìm sót, không nhất quán)."]]}, "10": {"g": [["We split the data into four tables: composers, songs, singers and recordings.", "Ta tách dữ liệu thành bốn bảng: nhạc sĩ, bản nhạc, ca sĩ, bản thu âm."]], "t": [["split", "/splɪt/", "tách"]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"t": [["unique key", "/juˈniːk kiː/", "khoá duy nhất"]], "q": [["Which field links songs to composers?", "Trường nào liên kết bản nhạc với nhạc sĩ?", "idNhacsi, a foreign key in bannhac."]]}, "13": {"m": "Cho HS thử chèn bản nhạc với mã nhạc sĩ không có để thấy khoá ngoài chặn lại."}, "14": {"q": [["Why is the id field an integer, not text?", "Vì sao trường id là số nguyên, không phải văn bản?", "It is shorter and faster to compare and join (ngắn, so sánh nhanh)."]]}, "15": {"l": [["Design the tables for your own topic in groups.", "Thiết kế bảng cho đề tài của nhóm em."]], "m": "Gợi ý đề tài gần gũi: thư viện lớp, câu lạc bộ, giải bóng đá trường."}, "16": {"m": "Nhắc HS so thiết kế của AI với năm bước đã học, tìm chỗ thiếu khoá hoặc lặp dữ liệu."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["Why do we split data into several tables?", "Vì sao tách dữ liệu thành nhiều bảng?", "To reduce redundancy and avoid inconsistency."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
