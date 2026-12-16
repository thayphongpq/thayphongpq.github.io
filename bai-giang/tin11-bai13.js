/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 13. Cơ sở dữ liệu quan hệ · soạn 2 tiết (90 phút)
   Nguồn: SGK Tin học 11 KNTT, trang 64–68 (qua trang tóm tắt tin-hoc/tin11-bai13.html). Chưa đối chiếu với tệp PowerPoint Bài 13 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: LỆCH PPCT – theo ghi chú PPCT ngày 15/12 bài này 3 tiết, bài giảng mới soạn 2 tiết (có thể tách slide 15 Luyện tập và phần Vận dụng kì thi tốt nghiệp sang tiết 3); slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI) là mở rộng.
   Dữ liệu CSDL âm nhạc và bảng điểm thi lấy theo SGK; tên học sinh là tên ví dụ của SGK. Phần SQL mở rộng của trang tóm tắt để dành cho Bài 14.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai13/. */
window.BAI_GIANG = {
  ma: "tin11-bai13",
  tieuDe: { vi: "Bài 13. Cơ sở dữ liệu quan hệ", en: "Lesson 13. Relational databases" },
  tomTat: "../tin-hoc/tin11-bai13.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · PPCT ghi 3 tiết, thầy có thể tách phần luyện tập, vận dụng sang tiết 3",
    thietBi: {
      gv: [
        { vi: "Phòng máy, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "A computer lab, TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 13 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 13 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn lại Bài 12: hệ QTCSDL và hệ CSDL.", en: "Review Lesson 12: DBMSs and database systems." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 13 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và chỉ ra bản ghi, trường trên bảng. Lớp khá: Mức 3 – nhóm giải thích bằng tiếng Anh khoá chính, khoá ngoài của CSDL học tập. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 13 in English. New classes: Level 1 – only the word list and pointing to records and fields. Stronger classes: Level 3 – groups explain the primary and foreign keys of a school database in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 13; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "model", am: "/ˈmɒdl/", nghia: "mô hình", cau: "The relational model organises data into tables." },
        { tu: "relational", am: "/rɪˈleɪʃənl/", nghia: "(thuộc) quan hệ", cau: "MySQL is a relational DBMS." },
        { tu: "record", am: "/ˈrekɔːd/", nghia: "bản ghi (một hàng)", cau: "Each row of the table is a record." },
        { tu: "field", am: "/fiːld/", nghia: "trường (một cột)", cau: "The Composers table has two fields: Aid and name." },
        { tu: "primary key", am: "/ˈpraɪməri kiː/", nghia: "khoá chính", cau: "Mid is the primary key of the Songs table." },
        { tu: "foreign key", am: "/ˈfɒrən kiː/", nghia: "khoá ngoài", cau: "Aid is a foreign key in the Songs table." },
        { tu: "join", am: "/dʒɔɪn/", nghia: "liên kết (ghép nối) dữ liệu", cau: "We join two tables on the same key value." },
        { tu: "data type", am: "/ˈdeɪtə taɪp/", nghia: "kiểu dữ liệu", cau: "The data type of the Mark field is a decimal number." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Định nghĩa", en: "Defining" }, mau: ["A relational database stores data in tables that are related to each other.", "A key is a field whose values are different in every record."] },
          { chucNang: { vi: "Giải thích", en: "Explaining" }, mau: ["Mid is the primary key because every song has its own code.", "Song titles cannot be a key because two songs may have the same title."] },
          { chucNang: { vi: "Mô tả quan hệ", en: "Describing links" }, mau: ["The Songs table is linked to the Composers table through Aid.", "Aid in the Songs table refers to the Composers table."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc kết quả chương trình tra cứu, liên kết bảng và kiểm tra khoá ngoài, và khi giải thích lựa chọn khoá chính cho CSDL học tập.", en: "Ss use English when they read the output of programs that look up, join tables and check foreign keys, and when they explain primary key choices for a school database." }
      },
      c4: {
        content: { vi: "Mô hình và CSDL quan hệ; bản ghi, trường; khoá, khoá chính, khoá ngoài; liên kết dữ liệu; kiểu dữ liệu của trường.", en: "The relational model and relational databases; records and fields; keys, primary keys, foreign keys; joining data; field data types." },
        communication: { vi: "Dùng mẫu câu ở mục b để định nghĩa, giải thích lựa chọn khoá, mô tả quan hệ giữa các bảng.", en: "Use the frames in b) to define, explain key choices and describe how tables are linked." },
        cognition: { vi: "Phân tích bảng để tìm khoá; giải thích vì sao không lưu sẵn bảng liên kết; thiết kế khoá cho CSDL học tập, thi tốt nghiệp.", en: "Analyse tables to find keys; explain why joined tables are not stored; design keys for school and exam databases." },
        culture: { vi: "Trân trọng các ca khúc Việt Nam trong CSDL ví dụ; hiểu số CCCD là thông tin cá nhân cần bảo mật.", en: "Value the Vietnamese songs in the example; understand that ID card numbers are personal data to protect." }
      },
      phieu: {
        tomTat: [
          "A relational database stores data in tables that are related to each other. The model was proposed by Edgar F. Codd in the 1970s.",
          "Each row of a table is a record (one object); each column is a field (one property).",
          "A key is a field or group of fields whose values are never repeated; the primary key is the key we choose, usually the one with the fewest fields.",
          "A foreign key of table A is the primary key of table B; with it we can join the two tables. Each field has a data type, which saves space and stops wrong data."
        ],
        viDu: {
          de: "In the Recordings table (Mid, Sid), Mid 0001 and Sid TK each appear more than once. What is the primary key?",
          buoc: [
            "Step 1 – Mid alone is not a key: 0001 appears twice.",
            "Step 2 – Sid alone is not a key: TK appears twice.",
            "Step 3 – The pair (Mid, Sid) is never repeated, so the primary key is (Mid, Sid)."
          ]
        },
        cau: [
          { loai: "chon", de: "Which field is the best primary key for a Students table?", chon: ["Full name", "Date of birth", "Student number", "Address"], dung: 2, dap: "C. Student number (names can be the same)." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["record", "bản ghi"], ["field", "trường"], ["primary key", "khoá chính"], ["foreign key", "khoá ngoài"]], dap: "1 – bản ghi; 2 – trường; 3 – khoá chính; 4 – khoá ngoài." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Each row of a table is a field.", dung: false }, { en: "A table can have more than one key.", dung: true }, { en: "A foreign key value must exist in the table it refers to.", dung: true }, { en: "We should store the joined table to save time.", dung: false }], dap: "F – T – T – F." },
          { loai: "tinh", de: "The Songs table has 6 records, and composer Van Cao wrote 2 of them. If we stored the joined table, how many times would his name be stored? How many times in the Composers table?", dap: "2 times in the joined table; only 1 time in the Composers table." },
          { loai: "giaiThich", de: "Explain in English why we choose data types for fields.", dap: "Data types save storage space and stop wrong data, for example letters in a mark field or 31/02 as a date." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 13."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được khái niệm CSDL quan hệ.", en: "States what a relational database is." },
          { vi: "Chỉ ra được bản ghi, trường, khoá chính, khoá ngoài trong bảng cho trước.", en: "Points out records, fields, primary keys and foreign keys in given tables." },
          { vi: "Giải thích được liên kết dữ liệu và vai trò của kiểu dữ liệu.", en: "Explains joins and why data types matter." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng record, field, primary key, foreign key, join.", en: "Uses record, field, primary key, foreign key and join correctly." },
          { vi: "Giải thích với because / cannot … because.", en: "Explains with because / cannot … because." }
        ],
        exit: [
          { vi: "Viết khoá chính của bảng Bản thu âm và giải thích bằng tiếng Anh.", en: "Write the primary key of the Recordings table and explain it in English." },
          { vi: "Nêu một khoá ngoài trong CSDL âm nhạc.", en: "Name one foreign key in the music database." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: mô hình CSDL là gì?", en: "Warm-up: what is a database model?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; biết có nhiều mô hình CSDL, phổ biến nhất là mô hình quan hệ.", en: "Know the objectives; meet the key words; know there are many database models and the relational one is the most common." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ý kiến của nhóm; kết quả ghép thẻ.", en: "Group ideas; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What do you think a database model is?", "Theo em, mô hình CSDL là gì?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["Discuss in pairs.", "Thảo luận theo cặp."]] },
          baoCao: { vi: "Nhóm nêu ý kiến.", en: "Groups share ideas.", noi: [["Share your idea.", "Nêu ý kiến của nhóm."]] },
          ketLuan: { vi: "GV dẫn vào bài: mô hình quan hệ tổ chức dữ liệu thành các bảng có quan hệ.", en: "T leads in: the relational model organises data into related tables.", noi: [["Today: tables that talk to each other.", "Hôm nay: những bảng biết “nói chuyện” với nhau."]] }
        } },
      { ten: { vi: "Khái niệm CSDL quan hệ; bản ghi, trường, khoá", en: "Relational databases; records, fields and keys" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Tra cứu được dữ liệu qua nhiều bảng; hiểu CSDL quan hệ, bản ghi, trường, khoá, khoá chính.", en: "Look up data across several tables; understand relational databases, records, fields, keys and primary keys." },
        noiDung: { vi: "Hoạt động 1 (CSDL âm nhạc); chương trình tra cứu; khái niệm; bản ghi, trường; khoá, khoá chính; Đúng/Sai.", en: "Activity 1 (the music database); a lookup program; definitions; records and fields; keys and primary keys; true/false." },
        sanPham: { vi: "Câu trả lời Hoạt động 1; kết quả chương trình; khoá chính của các bảng.", en: "Activity 1 answers; the program output; the primary key of each table." },
        toChuc: {
          chuyenGiao: { vi: "GV giao Hoạt động 1 (slide 7), giao chạy chương trình (slide 8), giảng khái niệm (slide 9), khoá (slide 10).", en: "T sets Activity 1 (slide 7), the program (slide 8), explains the definitions (slide 9) and keys (slide 10).", noi: [["Who wrote song 0002?", "Ai là tác giả bản nhạc 0002?"]] },
          thucHien: { vi: "HS tra bảng bằng tay, rồi chạy chương trình với một bản thu âm khác.", en: "Ss look up the tables by hand, then run the program with another recording.", noi: [["Try the recording 0001 LD.", "Thử bản thu âm 0001 LD."]] },
          baoCao: { vi: "Vài HS đọc kết quả; cả lớp chơi Đúng/Sai (slide 11).", en: "Some Ss read the output; the class plays true/false (slide 11).", noi: [["Which code links the two tables?", "Mã nào nối hai bảng?"]] },
          ketLuan: { vi: "GV chốt khái niệm CSDL quan hệ, bản ghi, trường, khoá chính.", en: "T concludes with relational databases, records, fields and primary keys.", noi: [["Rows are records, columns are fields.", "Hàng là bản ghi, cột là trường."]] }
        } },
      { ten: { vi: "Khoá ngoài, liên kết dữ liệu, kiểu dữ liệu", en: "Foreign keys, joins and data types" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Hiểu khoá ngoài và liên kết dữ liệu; biết vai trò kiểu dữ liệu; xác định khoá cho CSDL học tập.", en: "Understand foreign keys and joins; know why data types matter; find keys for a school database." },
        noiDung: { vi: "Hình 13.1; chương trình liên kết và kiểm tra khoá ngoài; bảng kiểu dữ liệu; luyện tập CSDL học tập; AI.", en: "Figure 13.1; a join and foreign key program; the data type table; practice with a school database; AI." },
        sanPham: { vi: "Kết quả chương trình; bảng khoá chính, khoá ngoài của CSDL học tập.", en: "The program output; a table of primary and foreign keys for the school database." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng khoá ngoài (slide 12), giao chạy chương trình (slide 13), giảng kiểu dữ liệu (slide 14), giao luyện tập (slide 15), bàn về AI (slide 16).", en: "T explains foreign keys (slide 12), sets the program (slide 13), explains data types (slide 14), sets the practice (slide 15) and discusses AI (slide 16).", noi: [["Can we add a song with Aid 9?", "Có thêm được bản nhạc có Aid 9 không?"]] },
          thucHien: { vi: "HS chạy chương trình; nhóm xác định khoá cho ba bảng Hocsinh, Monhoc, Diem.", en: "Ss run the program; groups find keys for the Students, Subjects and Marks tables.", noi: [["Find the primary key of the Marks table.", "Tìm khoá chính của bảng Diem."]] },
          baoCao: { vi: "Nhóm trình bày và giải thích bằng tiếng Anh.", en: "Groups present and explain in English.", noi: [["The primary key is … because …", "Khoá chính là … vì …"]] },
          ketLuan: { vi: "GV chốt: khoá ngoài nối các bảng; liên kết khi cần, không lưu sẵn; kiểu dữ liệu giúp tiết kiệm và kiểm soát dữ liệu.", en: "T concludes: foreign keys link tables; join when needed, don't store the result; data types save space and control data.", noi: [["Join when you need it, don't store it.", "Cần thì liên kết, không lưu sẵn."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ RECORD.", en: "A 6-box game; the RECORD crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá RECORD.", en: "Mystery box answers; the keyword RECORD." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; vận dụng SGK (kì thi tốt nghiệp); chuẩn bị Bài 14.", en: "Key points; the textbook application (graduation exam); preparing for Lesson 14." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 14 (slide 20).", en: "T comments and asks Ss to prepare Lesson 14 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu", en: "Topic 4. Introduction to database systems" },
      tieu: { vi: "Bài 13. Cơ sở dữ liệu quan hệ", en: "Lesson 13. Relational databases" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we learn how most databases in the world are organised.", "Chào cả lớp. Hôm nay ta học cách tổ chức của hầu hết các CSDL trên thế giới."],
        ["Lesson 13: Relational databases.", "Bài 13: Cơ sở dữ liệu quan hệ."]
      ],
      lenh: [["Open your textbooks to page 64, please.", "Các em mở sách trang 64."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Hiểu mô hình CSDL quan hệ.", en: "Understand the relational database model." },
          { vi: "Hiểu các thuật ngữ: bảng, bản ghi, trường, khoá, khoá chính, khoá ngoài, liên kết dữ liệu, kiểu dữ liệu của trường.", en: "Understand the terms: table, record, field, key, primary key, foreign key, join, field data type." },
          { vi: "Giải thích lựa chọn khoá bằng tiếng Anh.", en: "Explain key choices in English." }
        ] }
      ],
      giang: [["Email, social media and school apps all use relational databases.", "Thư điện tử, mạng xã hội, ứng dụng trường học đều dùng CSDL quan hệ."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Đọc dữ liệu qua nhiều bảng; tìm khoá; liên kết bảng và kiểm tra khoá ngoài bằng chương trình; chọn kiểu dữ liệu phù hợp.", en: "Read data across tables; find keys; join tables and check foreign keys with programs; choose suitable data types." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết AI có thể gợi ý thiết kế bảng và khoá, nhưng người thiết kế phải kiểm tra khoá có thật sự không trùng.", en: "Know that AI can suggest tables and keys, but designers must check that the keys are really unique." }]
          ] } }
      ],
      giang: [["Good keys keep data correct and easy to link.", "Khoá tốt giúp dữ liệu đúng và dễ liên kết."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["model", "/ˈmɒdl/", "mô hình"],
            ["relational", "/rɪˈleɪʃənl/", "(thuộc) quan hệ"],
            ["record", "/ˈrekɔːd/", "bản ghi"],
            ["field", "/fiːld/", "trường"],
            ["primary key", "/ˈpraɪməri kiː/", "khoá chính"],
            ["foreign key", "/ˈfɒrən kiː/", "khoá ngoài"],
            ["join", "/dʒɔɪn/", "liên kết dữ liệu"],
            ["data type", "/ˈdeɪtə taɪp/", "kiểu dữ liệu"]
          ] } }
      ],
      tu: [["record", "/ˈrekɔːd/", "bản ghi"], ["foreign key", "/ˈfɒrən kiː/", "khoá ngoài"]],
      giang: [["A record (noun): REC-ord. Foreign: the g is silent.", "Record (danh từ) nhấn âm REC. Foreign: chữ g câm."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Mô hình CSDL là gì?", en: "What is a database model?" },
      khoi: [
        { p: { vi: "Có nhiều cách tổ chức CSDL, gọi là các mô hình CSDL. Từ những năm 1970, Edgar Frank Codd đề xuất mô hình CSDL quan hệ; nay đây là mô hình phổ biến nhất, có trong hầu hết các ứng dụng quản lí, kể cả thư điện tử, mạng xã hội.", en: "There are many ways to organise a database, called database models. In the 1970s Edgar Frank Codd proposed the relational model; today it is the most common, used in almost every management app, even email and social media." } },
        { ds: [
          { vi: "Mô hình CSDL mô tả **cấu trúc** của CSDL: dữ liệu gồm những thành phần nào, liên hệ ra sao, cập nhật và truy xuất thế nào.", en: "A database model describes the **structure** of a database: its parts, how they are linked, how data is updated and retrieved." },
          { vi: "Mô hình quan hệ: dữ liệu là các **bảng** có quan hệ với nhau. (Mở rộng: còn có mô hình phân cấp dạng cây…)", en: "The relational model: data is a set of related **tables**. (Extension: there is also the hierarchical, tree-shaped model…)" }
        ] }
      ],
      giang: [["Think of a model as the plan of a house: rooms, doors and how you move between them.", "Hãy coi mô hình như bản vẽ ngôi nhà: các phòng, các cửa và cách đi giữa các phòng."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["record", "bản ghi"],
          ["field", "trường"],
          ["primary key", "khoá chính"],
          ["foreign key", "khoá ngoài"],
          ["join", "liên kết dữ liệu"],
          ["data type", "kiểu dữ liệu"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Hoạt động 1", en: "Period 1 · 1. Activity 1" },
      tieu: { vi: "CSDL âm nhạc (Hình 13.1)", en: "The music database (Figure 13.1)" },
      khoi: [
        { cot: [
          [{ bang: { dau: [{ vi: "Aid", en: "Aid" }, { vi: "TenNS (nhạc sĩ)", en: "Composer" }], hang: [["1", "Đỗ Nhuận"], ["2", "Văn Cao"], ["3", "Hoàng Việt"], ["4", "Nguyễn Tài Tuệ"]] } },
           { bang: { dau: [{ vi: "Sid", en: "Sid" }, { vi: "TenCS (ca sĩ)", en: "Singer" }], hang: [["TK", "Trần Khánh"], ["LD", "Lê Dung"], ["TN", "Tân Nhàn"], ["QH", "Quốc Hương"]] } }],
          [{ bang: { dau: [{ vi: "Mid", en: "Mid" }, { vi: "Aid", en: "Aid" }, { vi: "TenBN (bản nhạc)", en: "Song" }], hang: [["0001", "1", "Du kích sông Thao"], ["0002", "2", "Trường ca sông Lô"], ["0003", "3", "Tình ca"], ["0004", "4", "Xa khơi"], ["0005", "1", "Việt Nam quê hương tôi"], ["0006", "2", "Tiến về Hà Nội"]] } },
           { p: { vi: "Bản thu âm (Mid, Sid): 0001 TK · 0001 LD · 0005 TK · 0005 TN · 0002 QH…", en: "Recordings (Mid, Sid): 0001 TK · 0001 LD · 0005 TK · 0005 TN · 0002 QH…" } }]
        ] },
        { so: [
          { vi: "Nhạc sĩ nào là tác giả “Trường ca sông Lô” và “Xa khơi”?", en: "Who composed songs 0002 and 0004?" },
          { vi: "Bản thu âm “0005 TN” là bản nhạc nào, do ca sĩ nào thể hiện?", en: "Recording “0005 TN” is which song, sung by whom?" }
        ] }
      ],
      giang: [["The tables are linked by codes: Aid, Mid and Sid.", "Các bảng nối với nhau qua các mã: Aid, Mid, Sid."]],
      hoiGV: [["Song 0002 has Aid 2. Who is composer 2?", "Bản nhạc 0002 có Aid 2. Nhạc sĩ mã 2 là ai?", "Văn Cao; bản 0004 (Aid 4) là Nguyễn Tài Tuệ; 0005 TN là Việt Nam quê hương tôi, ca sĩ Tân Nhàn."]]
    },
    /* 8 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: tra cứu qua nhiều bảng (Python)", en: "Hands-on: looking up across tables (Python)" },
      khoi: [
        { so: [
          { vi: "Mỗi bảng là một từ điển, khoá là mã (Aid, Sid, Mid).", en: "Each table is a dictionary whose key is a code (Aid, Sid, Mid)." },
          { vi: "Gõ một bản thu âm dạng “Mid Sid” (ví dụ 0005 TN, 0001 LD). Chương trình đi từ bảng này sang bảng kia.", en: "Type a recording as “Mid Sid” (for example 0005 TN, 0001 LD). The program moves from table to table." }
        ] },
        { py: "composers = {1: \"Đỗ Nhuận\", 2: \"Văn Cao\", 3: \"Hoàng Việt\", 4: \"Nguyễn Tài Tuệ\"}\nsingers = {\"TK\": \"Trần Khánh\", \"LD\": \"Lê Dung\", \"TN\": \"Tân Nhàn\", \"QH\": \"Quốc Hương\"}\nsongs = {\"0001\": (1, \"Du kích sông Thao\"), \"0002\": (2, \"Trường ca sông Lô\"),\n         \"0003\": (3, \"Tình ca\"), \"0004\": (4, \"Xa khơi\"),\n         \"0005\": (1, \"Việt Nam quê hương tôi\"), \"0006\": (2, \"Tiến về Hà Nội\")}\n\nfor mid in (\"0002\", \"0004\"):\n    aid, title = songs[mid]                 # Songs -> Aid\n    print(title, \"- composer:\", composers[aid])   # Aid -> Composers\n\nmid, sid = input(\"Recording (Mid Sid): \").split()\naid, title = songs[mid]\nprint(\"Recording\", mid, sid, \"=\", title)\nprint(\"  composer:\", composers[aid], \"| singer:\", singers[sid])", vao: "0005 TN" },
        { hoi: { cau: { vi: "Vì sao tra từ bảng này sang bảng kia được?", en: "Why can we move from one table to another?" }, chon: [{ vi: "Vì các bảng có mã chung", en: "Because the tables share codes" }, { vi: "Vì các bảng có cùng số hàng", en: "Because the tables have the same number of rows" }, { vi: "Vì tên bài hát không trùng", en: "Because song titles are never repeated" }], dung: 0, giai: { vi: "Các bảng có quan hệ qua thuộc tính chung (Aid, Mid, Sid).", en: "The tables are related through shared fields (Aid, Mid, Sid)." } } }
      ],
      giang: [["Each lookup uses a code to jump to another table.", "Mỗi lần tra dùng một mã để nhảy sang bảng khác."]],
      lenh: [["Try 0001 LD and 0002 QH.", "Thử 0001 LD và 0002 QH."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1–2a. CSDL quan hệ; bản ghi, trường", en: "Period 1 · 1–2a. Relational databases; records, fields" },
      tieu: { vi: "CSDL quan hệ, bản ghi và trường", en: "Relational databases, records and fields" },
      khoi: [
        { ghiNho: [
          { vi: "**Mô hình dữ liệu quan hệ** tổ chức dữ liệu thành các bảng; mỗi bảng chứa dữ liệu của các đối tượng có cùng thuộc tính, các bảng có quan hệ với nhau.", en: "The **relational data model** organises data into tables; each table holds objects with the same properties, and the tables are related." },
          { vi: "**CSDL quan hệ** lưu dữ liệu dưới dạng các bảng có quan hệ với nhau. Hệ QTCSDL dùng cho nó gọi là **hệ QTCSDL quan hệ** (MySQL, SQL Server, Oracle…).", en: "A **relational database** stores data as related tables. A DBMS for it is a **relational DBMS** (MySQL, SQL Server, Oracle…)." }
        ] },
        { ds: [
          { vi: "Mỗi **hàng** là một **bản ghi** (record): thông tin về một đối tượng. Ví dụ hàng “2 – Văn Cao”.", en: "Each **row** is a **record**: information about one object. Example: the row “2 – Van Cao”." },
          { vi: "Mỗi **cột** là một **trường** (field): một thuộc tính. Ví dụ bảng Nhạc sĩ có hai trường Aid và TenNS.", en: "Each **column** is a **field**: one property. Example: the Composers table has two fields, Aid and the name." }
        ] }
      ],
      giang: [["Rows are records, columns are fields.", "Hàng là bản ghi, cột là trường."]],
      hoiGV: [["Which columns does the Songs table have? Which field do Recordings and Singers share?", "Bảng Bản nhạc có những cột nào? Bảng Bản thu âm và Ca sĩ có chung thuộc tính nào?", "Mid, Aid, TenBN; chung Sid (Bản thu âm – Bản nhạc chung Mid)."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · 2b. Khoá, khoá chính", en: "Period 1 · 2b. Keys and primary keys" },
      tieu: { vi: "Khoá và khoá chính", en: "Keys and primary keys" },
      khoi: [
        { ds: [
          { vi: "**Khoá**: trường hay nhóm trường có giá trị **không trùng nhau** ở các bản ghi, xác định duy nhất một bản ghi.", en: "A **key**: a field or group of fields whose values are **never repeated**, so it identifies exactly one record." },
          { vi: "Một bảng có thể có nhiều khoá; chọn một làm **khoá chính**, thường là khoá có **ít trường nhất**.", en: "A table may have many keys; we choose one as the **primary key**, usually the one with the **fewest fields**." },
          { vi: "Bản nhạc: **Mid** là khoá chính. TenBN không làm khoá (bản nhạc có thể trùng tên); Aid không là khoá (Aid 1 xuất hiện hai lần).", en: "Songs: **Mid** is the primary key. The title can't be a key (titles may repeat); Aid isn't a key (Aid 1 appears twice)." },
          { vi: "Bản thu âm: Mid lặp, Sid lặp, nhưng cặp **(Mid, Sid)** không trùng → khoá chính gồm hai trường.", en: "Recordings: Mid repeats, Sid repeats, but the pair **(Mid, Sid)** never does → a two-field primary key." }
        ] }
      ],
      giang: [["Names can repeat, so we use codes as keys.", "Tên có thể trùng, nên ta dùng mã làm khoá."]],
      hoiGV: [["What is the primary key of the Singers table?", "Khoá chính của bảng Ca sĩ là gì?", "Sid."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Mỗi cột của bảng là một bản ghi.", en: "Each column of a table is a record.", dung: false, giai: { vi: "Cột là trường; hàng là bản ghi.", en: "A column is a field; a row is a record." } },
          { vi: "Một bảng có thể có nhiều khoá.", en: "A table can have more than one key.", dung: true },
          { vi: "Tên bản nhạc là khoá chính tốt nhất của bảng Bản nhạc.", en: "The song title is the best primary key for the Songs table.", dung: false, giai: { vi: "Tên có thể trùng; dùng Mid.", en: "Titles may repeat; use Mid." } },
          { vi: "Khoá chính có thể gồm nhiều trường.", en: "A primary key can have more than one field.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2c. Khoá ngoài", en: "Period 2 · 2c. Foreign keys" },
      tieu: { vi: "Khoá ngoài: sợi dây nối các bảng", en: "Foreign keys: the links between tables" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai13/tin11-h13-1.svg", alt: "Khoá chính và khoá ngoài nối bốn bảng Nhạc sĩ, Bản nhạc, Bản thu âm, Ca sĩ", chu: { vi: "Minh hoạ: khoá chính, khoá ngoài của CSDL âm nhạc", en: "Illustration: primary and foreign keys of the music database" } }],
          [{ ds: [
            { vi: "Bảng A có trường k là **khoá chính của bảng B** → k là **khoá ngoài** của A; A và B có quan hệ qua khoá ngoài.", en: "If table A has a field k that is **the primary key of table B**, k is a **foreign key** of A; A and B are linked through it." },
            { vi: "Aid: khoá chính của Nhạc sĩ, khoá ngoài của Bản nhạc. Bản thu âm có hai khoá ngoài: Mid và Sid.", en: "Aid: primary key of Composers, foreign key of Songs. Recordings has two foreign keys: Mid and Sid." },
            { vi: "Giá trị khoá ngoài **phải có** trong bảng được tham chiếu: không thể có bản nhạc với Aid = 9.", en: "A foreign key value **must exist** in the table it refers to: there can be no song with Aid = 9." }
          ] }]
        ] }
      ],
      giang: [["A foreign key points to a record in another table.", "Khoá ngoài trỏ tới một bản ghi ở bảng khác."]],
      hoiGV: [["Can a foreign key also be part of a primary key?", "Khoá ngoài có thể là một phần của khoá chính không?", "Có: Mid, Sid là hai khoá ngoài và cùng tạo thành khoá chính của Bản thu âm."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · 2d. Liên kết dữ liệu · Practice", en: "Period 2 · 2d. Joins · Hands-on" },
      tieu: { vi: "Thực hành: liên kết hai bảng và kiểm tra khoá ngoài (Python)", en: "Hands-on: joining two tables and checking a foreign key (Python)" },
      khoi: [
        { so: [
          { vi: "Ghép mỗi bản nhạc với nhạc sĩ có **cùng Aid**: đó là **liên kết (join)** theo khoá.", en: "Match each song with the composer that has **the same Aid**: that is a **join** on the key." },
          { vi: "Gõ Aid cho bản nhạc mới: 9 (không có) rồi 3 (có). Quan sát hệ thống từ chối hay chấp nhận.", en: "Type an Aid for a new song: 9 (doesn't exist), then 3 (exists). See whether it is rejected or accepted." }
        ] },
        { py: "composers = {1: \"Đỗ Nhuận\", 2: \"Văn Cao\", 3: \"Hoàng Việt\", 4: \"Nguyễn Tài Tuệ\"}\nsongs = [(\"0001\", 1, \"Du kích sông Thao\"), (\"0002\", 2, \"Trường ca sông Lô\"),\n         (\"0003\", 3, \"Tình ca\"), (\"0004\", 4, \"Xa khơi\"),\n         (\"0005\", 1, \"Việt Nam quê hương tôi\"), (\"0006\", 2, \"Tiến về Hà Nội\")]\n\nprint(\"JOIN Songs and Composers ON Aid\")\nfor mid, aid, title in songs:\n    print(mid, aid, composers[aid], \"-\", title)\n\nnames = [composers[aid] for _, aid, _ in songs]\nprint(\"If stored joined, 'Văn Cao' is repeated\", names.count(\"Văn Cao\"), \"times\")\n\naid = int(input(\"Aid of a new song: \"))\nif aid in composers:\n    print(\"Accepted: composer\", composers[aid])\nelse:\n    print(\"Rejected: no composer with Aid\", aid, \"(foreign key rule)\")", vao: "9" },
        { p: { vi: "Bảng liên kết chỉ tạo ra khi cần truy xuất. Lưu cố định sẽ lặp tên nhạc sĩ: dư thừa, dễ mất nhất quán.", en: "The joined table is made only when needed. Storing it would repeat composer names: redundancy and a risk of inconsistency." } }
      ],
      giang: [["Join when you need it, don't store it.", "Cần thì liên kết, không lưu sẵn."]],
      lenh: [["Type 9, then run again with 3.", "Gõ 9, rồi chạy lại với 3."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2e. Kiểu dữ liệu", en: "Period 2 · 2e. Data types" },
      tieu: { vi: "Các trường và kiểu dữ liệu", en: "Fields and data types" },
      khoi: [
        { bang: {
          dau: [{ vi: "Trường", en: "Field" }, { vi: "Ví dụ", en: "Example" }, { vi: "Kiểu dữ liệu", en: "Data type" }],
          hang: [
            ["SBD", "1", { vi: "Số nguyên", en: "Integer" }],
            [{ vi: "Họ tên", en: "Full name" }, "Phan Việt An", { vi: "Xâu kí tự (tối đa 64)", en: "Text (up to 64 characters)" }],
            [{ vi: "Giới tính", en: "Gender" }, { vi: "Nam", en: "Male" }, { vi: "Logic (Nam/Nữ)", en: "Boolean (male/female)" }],
            [{ vi: "Ngày sinh", en: "Date of birth" }, "17/10/2005", { vi: "Ngày tháng năm", en: "Date" }],
            [{ vi: "Điểm", en: "Mark" }, "6,25", { vi: "Số thập phân", en: "Decimal number" }],
            [{ vi: "Mã KT", en: "Test code" }, "A1001", { vi: "Xâu 5 kí tự", en: "Text, 5 characters" }]
          ] } },
        { ds: [
          { vi: "Hạn chế lãng phí dung lượng (Mã KT chỉ cần 5 kí tự).", en: "Save storage space (the test code needs only 5 characters)." },
          { vi: "Kiểm soát tính đúng đắn: hệ QTCSDL không nhận chữ trong trường Điểm, hay ngày 31/02.", en: "Control correctness: the DBMS rejects letters in the Mark field, or the date 31/02." }
        ] }
      ],
      giang: [["Every field holds one data type.", "Mỗi trường chứa dữ liệu cùng một kiểu."]],
      hoiGV: [["What data type would you choose for a phone number? Why?", "Em chọn kiểu dữ liệu nào cho số điện thoại? Vì sao?", "Xâu kí tự: có số 0 đầu, không dùng để tính toán."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 3. Luyện tập", en: "Period 2 · 3. Practice" },
      tieu: { vi: "Khoá của CSDL học tập", en: "Keys of a school database" },
      khoi: [
        { p: { vi: "Hocsinh (họ tên, số CCCD, số thẻ học sinh, ngày sinh, địa chỉ); Monhoc (tên, mã môn); Diem (số thẻ học sinh, mã môn, năm, học kì, loại điểm, điểm).", en: "Students (name, ID card number, student number, date of birth, address); Subjects (name, subject code); Marks (student number, subject code, year, term, mark type, mark)." } },
        { bang: {
          dau: [{ vi: "Bảng", en: "Table" }, { vi: "Khoá chính", en: "Primary key" }, { vi: "Khoá ngoài", en: "Foreign keys" }],
          hang: [
            ["Hocsinh", { vi: "Số thẻ học sinh", en: "Student number" }, { vi: "Không có", en: "None" }],
            ["Monhoc", { vi: "Mã môn", en: "Subject code" }, { vi: "Không có", en: "None" }],
            ["Diem", { vi: "(Số thẻ HS, mã môn, năm, học kì, loại điểm)*", en: "(student number, subject code, year, term, mark type)*" }, { vi: "Số thẻ HS; mã môn", en: "Student number; subject code" }]
          ] } },
        { p: { vi: "* Mỗi học kì có nhiều điểm thường xuyên, nên thực tế cần thêm trường “lần kiểm tra”. Số CCCD là một khoá, nhưng trường thường chọn số thẻ học sinh vì CCCD là thông tin cá nhân cần bảo mật.", en: "* There are several regular marks each term, so in practice we add a “test number” field. The ID card number is a key, but schools usually choose the student number because ID numbers are personal data." } }
      ],
      giang: [["Try it first, then compare with the table.", "Các em làm trước rồi so với bảng."]],
      hoiGV: [["Can the ID card number be the primary key of the Marks table?", "Số CCCD có làm khoá chính bảng Diem được không?", "Không, vì một học sinh có nhiều bản ghi điểm."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI và thiết kế CSDL quan hệ", en: "AI and relational database design" },
      khoi: [
        { ds: [
          { vi: "Trợ lí AI có thể gợi ý các bảng, khoá chính, khoá ngoài cho một bài toán quản lí.", en: "An AI assistant can suggest tables, primary keys and foreign keys for a management problem." },
          { vi: "Gợi ý có thể sai: AI hay chọn **tên** làm khoá. Người thiết kế phải kiểm tra khoá có thật sự **không trùng**.", en: "Its suggestions can be wrong: AI may choose **names** as keys. Designers must check that keys are really **unique**." },
          { vi: "Đừng đưa dữ liệu thật (số CCCD, điểm) vào công cụ AI công cộng; chỉ mô tả cấu trúc bảng.", en: "Don't give public AI tools real data (ID numbers, marks); describe only the table structure." }
        ] },
        { hoi: { cau: { vi: "AI gợi ý dùng “Họ tên” làm khoá chính bảng Hocsinh. Em nhận xét gì?", en: "AI suggests “full name” as the primary key of Students. What do you think?" }, chon: [{ vi: "Đúng, tên dễ nhớ", en: "Good, names are easy to remember" }, { vi: "Chưa tốt, tên có thể trùng; nên dùng số thẻ học sinh", en: "Not good, names can repeat; use the student number" }, { vi: "Không cần khoá chính", en: "No primary key is needed" }], dung: 1, giai: { vi: "Khoá phải không trùng nhau.", en: "A key must never repeat." } } }
      ],
      giang: [["AI drafts, you check.", "AI soạn nháp, em kiểm tra."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "CSDL quan hệ là gì? Ai đề xuất mô hình này?", en: "What is a relational database? Who proposed the model?" }, dap: { vi: "CSDL lưu dữ liệu dạng các bảng có quan hệ với nhau; Edgar Frank Codd (những năm 1970).", en: "A database that stores data as related tables; Edgar Frank Codd (1970s)." } },
          { cau: { vi: "Khoá chính của bảng Bản thu âm là gì?", en: "What is the primary key of the Recordings table?" }, chon: [{ vi: "Mid", en: "Mid" }, { vi: "Sid", en: "Sid" }, { vi: "(Mid, Sid)", en: "(Mid, Sid)" }], dung: 2, dap: { vi: "Nhóm hai trường (Mid, Sid).", en: "The two-field group (Mid, Sid)." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Khoá ngoài là gì? Cho ví dụ.", en: "What is a foreign key? Give an example." }, dap: { vi: "Trường của bảng A là khoá chính ở bảng B; ví dụ Aid trong bảng Bản nhạc.", en: "A field of table A that is the primary key of table B; e.g. Aid in the Songs table." } },
          { cau: { vi: "Vì sao không lưu sẵn bảng đã liên kết?", en: "Why don't we store the joined table?" }, dap: { vi: "Dữ liệu lặp lại: dư thừa, tốn chỗ, dễ mất nhất quán.", en: "Data repeats: redundancy, wasted space, risk of inconsistency." } },
          { cau: { vi: "Xác định kiểu dữ liệu cho trường nhằm mục đích gì?", en: "Why do we set a data type for each field?" }, dap: { vi: "Tiết kiệm dung lượng và kiểm soát tính đúng đắn của dữ liệu.", en: "To save space and keep data correct." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "RECORD", hang: [
          { dap: "PRIMARY", vt: 1, goiY: { vi: "Khoá chính: … key.", en: "The key we choose for a table: … key." } },
          { dap: "FOREIGN", vt: 3, goiY: { vi: "Khoá ngoài: … key.", en: "A key that refers to another table: … key." } },
          { dap: "CODD", vt: 0, goiY: { vi: "Họ của người đề xuất mô hình quan hệ.", en: "Surname of the man who proposed the relational model." } },
          { dap: "JOIN", vt: 1, goiY: { vi: "Liên kết dữ liệu hai bảng (tiếng Anh).", en: "To combine two tables on the same key value." } },
          { dap: "RELATIONAL", vt: 0, goiY: { vi: "“Quan hệ” trong CSDL quan hệ (tiếng Anh).", en: "MySQL is a … DBMS." } },
          { dap: "FIELD", vt: 4, goiY: { vi: "Trường – một cột của bảng (tiếng Anh).", en: "One column of a table." } }
        ], loiKet: { vi: "RECORD – mỗi hàng của bảng là một bản ghi.", en: "RECORD – each row of a table is a record." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "CSDL quan hệ lưu dữ liệu dạng các bảng có quan hệ; hàng là bản ghi, cột là trường.", en: "A relational database stores related tables; rows are records, columns are fields." },
          { vi: "Khoá: giá trị không trùng; khoá chính: khoá được chọn, thường ít trường nhất.", en: "A key never repeats; the primary key is the chosen key, usually with the fewest fields." },
          { vi: "Khoá ngoài của bảng A là khoá chính ở bảng B; nhờ đó liên kết được dữ liệu. Mỗi trường có một kiểu dữ liệu.", en: "A foreign key of A is the primary key of B, so we can join them. Each field has one data type." }
        ] },
        { so: [
          { vi: "Vận dụng SGK: đề xuất các bảng, khoá chính, khoá ngoài cho CSDL kì thi tốt nghiệp THPT (thí sinh, môn thi, phòng thi, điểm thi).", en: "Textbook application: design tables, primary and foreign keys for the graduation exam (candidates, subjects, rooms, marks)." },
          { vi: "Hoàn thành Worksheet 13.", en: "Finish Worksheet 13." },
          { vi: "Chuẩn bị Bài 14. SQL – Ngôn ngữ truy vấn có cấu trúc.", en: "Prepare for Lesson 14. SQL – Structured Query Language." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 14. SQL – Ngôn ngữ truy vấn có cấu trúc.", en: "See you in Lesson 14. SQL – Structured Query Language." } }],
      giang: [["Thank you, everyone. See you next lesson.", "Cảm ơn cả lớp. Hẹn gặp lại bài sau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"g": [["A data model is a way of organising data.", "Mô hình dữ liệu là cách tổ chức dữ liệu."]], "t": [["data model", "/ˈdeɪtə ˈmɒdl/", "mô hình dữ liệu"]]}, "7": {"q": [["Why do we store composers in a separate table?", "Vì sao lưu nhạc sĩ trong bảng riêng?", "To avoid repeating their names for every song (tránh lặp dữ liệu)."]], "t": [["composer", "/kəmˈpəʊzə/", "nhạc sĩ"]]}, "8": {"m": "Cho HS tra cứu một bài hát tên quen thuộc và đọc to tên nhạc sĩ bằng câu tiếng Anh."}, "9": {"g": [["In a relational database, each row is a record and each column is a field.", "Trong CSDL quan hệ, mỗi hàng là bản ghi, mỗi cột là trường."]], "t": [["relational", "/rɪˈleɪʃənl/", "quan hệ"], ["field", "/fiːld/", "trường"]]}, "10": {"g": [["A primary key identifies each record; no two records have the same value.", "Khoá chính xác định mỗi bản ghi; không có hai bản ghi trùng giá trị."]], "t": [["primary key", "/ˈpraɪməri kiː/", "khoá chính"]], "q": [["Is the student's name a good primary key? Why?", "Họ tên HS có phải khoá chính tốt không? Vì sao?", "No, two students can have the same name (có thể trùng tên)."]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["A foreign key is a field that links to the primary key of another table.", "Khoá ngoài là trường liên kết đến khoá chính của bảng khác."]], "t": [["foreign key", "/ˈfɒrən kiː/", "khoá ngoài"]]}, "13": {"t": [["join", "/dʒɔɪn/", "kết nối (bảng)"]], "m": "Cho HS thêm bài hát có mã nhạc sĩ không tồn tại để thấy chương trình báo lỗi khoá ngoài."}, "14": {"t": [["data type", "/ˈdeɪtə taɪp/", "kiểu dữ liệu"], ["text", "/tekst/", "văn bản"], ["date", "/deɪt/", "ngày"]]}, "15": {"l": [["Choose a primary key for each table and explain why.", "Chọn khoá chính cho mỗi bảng và giải thích."]], "m": "Chia nhóm, mỗi nhóm một bảng; trình bày bằng câu khung: The primary key is… because…"}, "16": {"m": "Nhắc HS AI chỉ gợi ý thiết kế; người thiết kế phải kiểm tra khoá và kiểu dữ liệu."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What is the difference between a primary key and a foreign key?", "Khoá chính và khoá ngoài khác nhau thế nào?", "A primary key identifies a record; a foreign key links to another table's primary key."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
