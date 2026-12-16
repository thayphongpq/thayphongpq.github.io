/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 9. Tạo danh sách, bảng · Chủ đề 4 · 2 tiết (PPCT 1LT + 1TH: tiết 1 lí thuyết, tiết 2 thực hành)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai09.html (theo SGK Tin học 12 KNTT, tr. 52–56); PPCT Tin học 12 của tổ (AI 12.C2.1; PPCT không ghi mã năng lực số).
   Chưa đối chiếu với tệp PowerPoint Bài 9 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: lịch, địa điểm ở bảng Nhiệm vụ 2 do trang tóm tắt đặt ra, có thể khác SGK; trang tóm tắt ghi bài giảng gốc có chỗ gõ nhầm
   "list-stype-type" (đúng là list-style-type); slide AI là phần mở rộng theo mã 12.C2.1; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải.
   Hai chương trình Python tự viết, chỉ để minh hoạ: tạo danh sách ol/ul và xem trước cách đánh số (type, start); kiểm tra số cột mỗi hàng của bảng
   có rowspan, colspan và in mã HTML của bảng.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai09/. */
window.BAI_GIANG = {
  ma: "tin12-bai09",
  tieuDe: { vi: "Bài 9. Tạo danh sách, bảng", en: "Lesson 9. Making lists and tables" },
  tomTat: "../tin-hoc/tin12-bai09.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · PPCT: 1 tiết lí thuyết + 1 tiết thực hành",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Notepad++ (hoặc Visual Studio Code) và trình duyệt; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A lab with Notepad++ (or Visual Studio Code) and a browser; TV (or projector); this bilingual slideshow." },
        { vi: "Hình 9.3 in sẵn; phiếu từ vựng và Worksheet 9 (Phụ lục 2, 3).", en: "Printed Figure 9.3; the vocabulary handout and Worksheet 9 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi; tệp HTML của Bài 8.", en: "Informatics 12 textbook (Applied Informatics), notebook; the HTML file from Lesson 8." },
        { vi: "Ôn thuộc tính thẻ và thuộc tính style.", en: "Revise tag attributes and the style attribute." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: tên thẻ là viết tắt tiếng Anh (ol = ordered list, li = list item, tr = table row, td = table data…), nên dạy được nhiều bằng tiếng Anh; bảng từ (slide 4), Worksheet 9. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên đầy đủ của thẻ bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 3: tag names are English short forms (ol = ordered list, li = list item, tr = table row, td = table data…), so much can be taught in English; word list (slide 4), Worksheet 9. New classes: Level 2 – teach in Vietnamese and read full tag names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 9; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "ordered list", am: "/ˈɔːdəd lɪst/", nghia: "danh sách có thứ tự", cau: "An ordered list numbers its items." },
        { tu: "unordered list", am: "/ʌnˈɔːdəd lɪst/", nghia: "danh sách không có thứ tự", cau: "An unordered list uses bullets." },
        { tu: "bullet", am: "/ˈbʊlɪt/", nghia: "dấu đầu dòng", cau: "Change the bullet to a square." },
        { tu: "nested list", am: "/ˈnestɪd lɪst/", nghia: "danh sách lồng nhau", cau: "Put the nested list inside li." },
        { tu: "row", am: "/rəʊ/", nghia: "hàng", cau: "Each row is a tr element." },
        { tu: "column", am: "/ˈkɒləm/", nghia: "cột", cau: "The number of cells sets the columns." },
        { tu: "cell", am: "/sel/", nghia: "ô", cau: "A data cell is td." },
        { tu: "merge", am: "/mɜːdʒ/", nghia: "gộp", cau: "Use colspan to merge three columns." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Chọn cách trình bày", en: "Choosing a layout" }, mau: ["We should use a table because each item has many details.", "A list is better when order matters."] },
          { chucNang: { vi: "Mô tả bảng", en: "Describing a table" }, mau: ["The table has seven rows and seven columns.", "This cell spans two rows."] },
          { chucNang: { vi: "Hướng dẫn lồng danh sách", en: "Explaining nesting" }, mau: ["Put the sub-list before the closing li tag.", "The second list starts at four."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên thẻ, kết quả hai chương trình, và khi mô tả số hàng, số cột, ô gộp.", en: "Ss use English when they read tag names and program results, and when they describe rows, columns and merged cells." }
      },
      c4: {
        content: { vi: "Danh sách ol (type, start), ul (list-style-type), li; danh sách mô tả dl, dt, dd; danh sách lồng nhau; bảng table, caption, tr, th, td; rowspan, colspan; định dạng bảng.", en: "Lists ol (type, start), ul (list-style-type), li; description lists dl, dt, dd; nested lists; tables table, caption, tr, th, td; rowspan, colspan; table formatting." },
        communication: { vi: "Dùng mẫu câu ở mục b để chọn cách trình bày, mô tả bảng và hướng dẫn lồng danh sách.", en: "Use the frames in b) to choose layouts, describe tables and explain nesting." },
        cognition: { vi: "Chọn danh sách hay bảng cho từng loại dữ liệu; đếm ô khi gộp hàng, cột.", en: "Choose lists or tables for each kind of data; count cells when merging rows and columns." },
        culture: { vi: "Các câu lạc bộ, môn học, hội chợ ẩm thực của trường; bảng điểm Việt Nam.", en: "School clubs, subjects and food fairs; Vietnamese mark sheets." }
      },
      phieu: {
        tomTat: [
          "Ordered list <ol> (type: 1, a, A, i, I; start); unordered list <ul> (list-style-type: disc, circle, square, none); each item is <li>.",
          "Description list: <dl> holds pairs of <dt> (term) and <dd> (description).",
          "Nested list: put the sub-list inside the parent's <li>…</li>.",
          "Table: <table> → rows <tr> → cells <th> (header) or <td> (data); <caption> is the title; rowspan merges rows, colspan merges columns."
        ],
        viDu: {
          de: "A mark sheet: Name spans 2 rows, Marks spans 3 columns. How many cells do you write in rows 1 and 2?",
          buoc: [
            "Step 1 – Row 1: Name (rowspan=\"2\") and Marks (colspan=\"3\"): 2 cells, covering 4 columns.",
            "Step 2 – Row 2: the first column is taken by Name, so write only Maths, Physics, Chemistry: 3 cells.",
            "Step 3 – Data rows: 4 cells each."
          ]
        },
        cau: [
          { loai: "chon", de: "Which code shows items C, D, E?", chon: ["<ol type=\"A\">", "<ol type=\"A\" start=\"3\">", "<ul type=\"A\">", "<ol start=\"C\">"], dung: 1, dap: "B. type A uses capital letters; start 3 begins at C." },
          { loai: "ghep", de: "Match each tag with its meaning.", cap: [["<li>", "mục danh sách"], ["<tr>", "hàng của bảng"], ["<th>", "ô tiêu đề"], ["<dd>", "phần mô tả"]], dap: "1 – mục danh sách; 2 – hàng của bảng; 3 – ô tiêu đề; 4 – phần mô tả." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "rowspan merges cells vertically.", dung: true }, { en: "A nested list goes after the parent's </li>.", dung: false }, { en: "<caption> comes right after <table>.", dung: true }, { en: "list-style-type: square works on <ol> to show numbers.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "A table has 2 header rows and 5 club rows; columns are Club, 5 weekdays and Place. How many rows and columns?", dap: "7 rows and 7 columns." },
          { loai: "giaiThich", de: "Explain in English why a food fair price list should be a table, not a list.", dap: "Each dish has several details (price, quantity, total); a table lines them up in columns so they are easy to compare and add." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 9; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Tạo được danh sách ol, ul, dl và danh sách lồng nhau.", en: "Makes ol, ul and dl lists and nested lists." },
          { vi: "Tạo được bảng có caption, th, td.", en: "Makes a table with caption, th and td." },
          { vi: "Gộp ô đúng bằng rowspan, colspan và đếm đúng số ô mỗi hàng.", en: "Merges cells with rowspan and colspan and counts cells per row correctly." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng row, column, cell, spans two rows.", en: "Uses row, column, cell and spans two rows correctly." },
          { vi: "Đọc đúng tên đầy đủ: ordered list, list item, table row, table data.", en: "Says the full names: ordered list, list item, table row, table data." }
        ],
        exit: [
          { vi: "Viết mã danh sách đánh số i, ii, iii gồm ba môn học.", en: "Write a list numbered i, ii, iii with three subjects." },
          { vi: "Nêu khác nhau giữa rowspan và colspan.", en: "Explain the difference between rowspan and colspan." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: trang web dễ đọc hơn bằng cách nào?", en: "Warm-up: how can a page be easier to read?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy cần dùng danh sách, bảng.", en: "Know the objectives; meet the key words; see why lists and tables help." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["How can we make long text easier to read?", "Làm sao để văn bản dài dễ đọc hơn?"]] },
          thucHien: { vi: "Cặp đôi đề xuất; chơi ghép thẻ.", en: "Pairs suggest ideas; they play the matching game.", noi: [["We can use a list for many similar items.", "Có thể dùng danh sách cho nhiều mục cùng loại."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["A table is good for prices.", "Bảng hợp với giá cả."]] },
          ketLuan: { vi: "GV dẫn vào danh sách.", en: "T leads in to lists.", noi: [["HTML has tags for lists and tables.", "HTML có thẻ tạo danh sách và bảng."]] }
        } },
      { ten: { vi: "Tạo danh sách; cấu trúc bảng", en: "Making lists; table structure" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Tạo danh sách ol, ul, dl, lồng nhau; hiểu cấu trúc bảng.", en: "Make ol, ul, dl and nested lists; understand table structure." },
        noiDung: { vi: "Hoạt động 1; ol, ul; dl, lồng nhau; chương trình tạo danh sách; Hoạt động 2, cấu trúc bảng.", en: "Activity 1; ol, ul; dl and nesting; the list program; Activity 2 and table structure." },
        sanPham: { vi: "Mã danh sách; đáp án Hoạt động 1, 2.", en: "List code; Activity 1 and 2 answers." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu Hoạt động 1, giảng ol, ul (slide 7), dl và lồng nhau (slide 8), chạy chương trình (slide 9), giảng bảng (slide 10).", en: "T sets Activity 1 and explains ol and ul (slide 7), dl and nesting (slide 8), runs the program (slide 9) and explains tables (slide 10).", noi: [["Each item goes in an li tag.", "Mỗi mục nằm trong thẻ li."]] },
          thucHien: { vi: "HS viết danh sách, thử type, start; làm Hoạt động 2.", en: "Ss write lists, try type and start, and do Activity 2.", noi: [["This list starts at C.", "Danh sách này bắt đầu từ C."]] },
          baoCao: { vi: "HS trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Ss present; the class plays true/false (slide 11).", noi: [["We should use a table because each dish has many details.", "Nên dùng bảng vì mỗi món có nhiều thông tin."]] },
          ketLuan: { vi: "GV chốt danh sách và cấu trúc bảng.", en: "T sums up lists and table structure.", noi: [["Table, row, cell: build it row by row.", "Bảng, hàng, ô: tạo từng hàng một."]] }
        } },
      { ten: { vi: "Gộp ô; thực hành Nhiệm vụ 1, 2", en: "Merging cells; Tasks 1 and 2" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Gộp ô, định dạng bảng; tạo danh sách câu lạc bộ và bảng lịch hoạt động.", en: "Merge and format cells; make the club list and the schedule table." },
        noiDung: { vi: "rowspan, colspan; chương trình kiểm tra bảng; Nhiệm vụ 1; Nhiệm vụ 2; lỗi thường gặp, luyện tập.", en: "rowspan and colspan; the table checker; Task 1; Task 2; common mistakes and practice." },
        sanPham: { vi: "Tệp danh_sach_clb.html và bảng lịch hoạt động.", en: "danh_sach_clb.html and the schedule table." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng gộp ô (slide 12), chạy chương trình (slide 13), giao Nhiệm vụ 1 (slide 14), Nhiệm vụ 2 (slide 15), luyện tập (slide 16).", en: "T explains merging (slide 12), runs the checker (slide 13) and sets Task 1 (slide 14), Task 2 (slide 15) and practice (slide 16).", noi: [["This cell spans two rows.", "Ô này chiếm hai hàng."]] },
          thucHien: { vi: "HS làm hai nhiệm vụ, lưu, mở trình duyệt.", en: "Ss do both tasks, save and open them in a browser.", noi: [["Row two has only five cells.", "Hàng hai chỉ có năm ô."]] },
          baoCao: { vi: "Vài HS chiếu trang.", en: "Some Ss show their pages.", noi: [["My table has seven rows and seven columns.", "Bảng của em có bảy hàng, bảy cột."]] },
          ketLuan: { vi: "GV chốt cách đếm ô.", en: "T sums up how to count cells.", noi: [["Do not write cells that are already taken.", "Không viết lại ô đã bị chiếm."]] }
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
        noiDung: { vi: "Ghi nhớ; chương trình Python tạo bảng điểm; chuẩn bị Bài 10.", en: "Key points; a Python program that makes a mark sheet; preparing for Lesson 10." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 10 (slide 20).", en: "T comments and asks Ss to prepare Lesson 10 (slide 20).", noi: [["Next lesson we link pages together.", "Bài sau ta liên kết các trang với nhau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính", en: "Topic 4. Solving problems with the help of computers" },
      tieu: { vi: "Bài 9. Tạo danh sách, bảng", en: "Lesson 9. Making lists and tables" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (1 lí thuyết + 1 thực hành)", en: "Time: 2 periods (1 theory + 1 practice)" } }
      ],
      giang: [
        ["Good morning, class. Long paragraphs are hard to read.", "Chào cả lớp. Đoạn văn dài rất khó đọc."],
        ["Today we organise content with lists and tables.", "Hôm nay ta sắp xếp nội dung bằng danh sách và bảng."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Tạo được danh sách có thứ tự, không có thứ tự, danh sách mô tả và danh sách lồng nhau bằng ol, ul, li, dl, dt, dd.", en: "Make ordered, unordered, description and nested lists with ol, ul, li, dl, dt and dd." },
          { vi: "Tạo được bảng bằng table, tr, th, td, caption; gộp ô bằng rowspan, colspan và định dạng bảng.", en: "Make tables with table, tr, th, td and caption; merge cells with rowspan and colspan and format tables." }
        ] }
      ],
      giang: [["By the end, you can make your class timetable as a web page.", "Cuối bài, em làm được thời khoá biểu lớp thành trang web."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Tổ chức dữ liệu thành danh sách, bảng rõ ràng trên trang web.", en: "Organise data into clear lists and tables on a web page." }],
            [{ vi: "AI", en: "AI" }, "12.C2.1", { vi: "Nhờ AI tạo khung bảng HTML, rồi tự đếm và sửa ô gộp cho đúng.", en: "Ask AI for a table skeleton, then count and fix the merged cells yourself." }]
          ] } }
      ],
      giang: [["AI often makes mistakes with merged cells. You will learn to check them.", "AI hay nhầm khi gộp ô. Các em sẽ học cách kiểm tra."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["ordered list", "/ˈɔːdəd lɪst/", "danh sách có thứ tự"],
            ["unordered list", "/ʌnˈɔːdəd lɪst/", "danh sách không có thứ tự"],
            ["bullet", "/ˈbʊlɪt/", "dấu đầu dòng"],
            ["nested list", "/ˈnestɪd lɪst/", "danh sách lồng nhau"],
            ["row", "/rəʊ/", "hàng"],
            ["column", "/ˈkɒləm/", "cột"],
            ["cell", "/sel/", "ô"],
            ["merge", "/mɜːdʒ/", "gộp"]
          ] } }
      ],
      tu: [["column", "/ˈkɒləm/", "cột"], ["merge", "/mɜːdʒ/", "gộp"]],
      giang: [["Column: the n is silent, COL-um.", "Column: chữ n câm."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trình bày thế nào cho dễ đọc?", en: "How can we make it easy to read?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Một trang web viết tên sáu ngành học liền trong một đoạn:", en: "A web page lists six university majors in one paragraph:" } },
          { kq: "Cong nghe thong tin, Truyen thong marketing, Cong nghe o to,\nDu lich - khach san, Thiet ke do hoa, Tri tue nhan tao" },
          { p: { vi: "Một lớp cần đăng các món ăn ở hội chợ kèm đơn giá, số lượng, thành tiền.", en: "A class needs to post its food fair dishes with price, quantity and total." } }],
          [{ hoi: { cau: { vi: "Mỗi trường hợp nên dùng gì?", en: "What should each case use?" }, chon: [{ vi: "Cả hai dùng đoạn văn", en: "A paragraph for both" }, { vi: "Ngành học: danh sách; món ăn: bảng", en: "Majors: a list; dishes: a table" }, { vi: "Ngành học: bảng; món ăn: danh sách", en: "Majors: a table; dishes: a list" }], dung: 1, giai: { vi: "Nhiều mục cùng loại thì dùng danh sách; mỗi mục có nhiều thông tin cần so sánh thì dùng bảng.", en: "Many similar items suit a list; items with several details to compare suit a table." } } }]
        ] }
      ],
      giang: [["Activity 1 and 2: list or table? Discuss with your partner.", "Hoạt động 1 và 2: danh sách hay bảng? Thảo luận với bạn."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["ordered list", "danh sách có thứ tự"],
          ["bullet", "dấu đầu dòng"],
          ["row", "hàng"],
          ["column", "cột"],
          ["cell", "ô"],
          ["merge", "gộp"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1a. Danh sách ol, ul", en: "Period 1 · 1a. ol and ul lists" },
      tieu: { vi: "Danh sách có thứ tự và không có thứ tự", en: "Ordered and unordered lists" },
      khoi: [
        { cot: [
          [{ p: { vi: "Mỗi mục đặt trong `<li>…</li>` (list item). `<ol>` đánh số 1, 2, 3…; `<ul>` dùng dấu đầu dòng.", en: "Each item goes in `<li>…</li>` (list item). `<ol>` numbers items 1, 2, 3…; `<ul>` uses bullets." } },
          { ma: "<ol type=\"A\" start=\"3\">\n  <li>Mục thứ nhất</li>\n  <li>Mục thứ hai</li>\n  <li>Mục thứ ba</li>\n</ol>" },
          { p: { vi: "Hiện C. D. E. Kiểu dấu của ul: `style=\"list-style-type: square;\"` (disc, circle, square, none).", en: "Shows C. D. E. Bullets for ul: `style=\"list-style-type: square;\"` (disc, circle, square, none)." } }],
          [{ bang: {
            dau: [{ vi: "Thuộc tính của ol", en: "ol attribute" }, { vi: "Giá trị", en: "Values" }],
            hang: [
              ["type", "\"1\" · \"a\" · \"A\" · \"i\" · \"I\""],
              ["start", { vi: "Số bắt đầu, ví dụ start=\"5\"", en: "The first number, e.g. start=\"5\"" }]
            ] } },
          { hinh: "tin12-bai09/tin12-h09-1.svg", alt: "Danh sách có thứ tự, không có thứ tự và danh sách mô tả", chu: { vi: "Hình 9.1. Danh sách ol, ul và dl (mô phỏng)", en: "Figure 9.1. ol, ul and dl lists (simulated)" } }]
        ] }
      ],
      giang: [["Ordered when the order matters, like a ranking. Unordered when it does not.", "Có thứ tự khi thứ tự có ý nghĩa, như xếp hạng. Không thứ tự khi không quan trọng."]],
      hoiGV: [["What does type=\"i\" start=\"4\" show?", "type=\"i\" start=\"4\" hiện gì?", "iv, v, vi…"]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1b, c. Danh sách mô tả, lồng nhau", en: "Period 1 · 1b, c. Description and nested lists" },
      tieu: { vi: "Danh sách mô tả và danh sách lồng nhau", en: "Description lists and nested lists" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Danh sách mô tả:** `<dl>` bọc các cặp `<dt>` (tên mục) – `<dd>` (mô tả, thụt vào).", en: "**Description list:** `<dl>` holds pairs of `<dt>` (term) and `<dd>` (description, indented)." } },
          { ma: "<dl>\n  <dt>Kem</dt>\n  <dd>Món ăn ngọt, ở dạng đông lạnh</dd>\n  <dt>Trà sữa</dt>\n  <dd>Đồ uống làm từ trà và sữa</dd>\n</dl>" }],
          [{ p: { vi: "**Lồng nhau:** danh sách con đặt **bên trong** `<li>…</li>` của mục cha, trước `</li>`.", en: "**Nested:** the sub-list goes **inside** the parent's `<li>…</li>`, before `</li>`." } },
          { ma: "<ol type=\"A\">\n  <li>Môn học bắt buộc\n    <ol><li>Toán</li><li>Ngữ văn</li><li>Ngoại ngữ</li></ol>\n  </li>\n  <li>Môn học lựa chọn\n    <ol start=\"4\"><li>Vật lí</li><li>Hoá học</li></ol>\n  </li>\n</ol>" },
          { p: { vi: "Danh sách con thứ hai dùng start=\"4\" để số nối tiếp 1, 2, 3.", en: "The second sub-list uses start=\"4\" to continue after 1, 2, 3." } }]
        ] }
      ],
      giang: [["Put the sub-list before the closing li tag.", "Đặt danh sách con trước thẻ đóng li."]],
      hoiGV: [["How do you make level 1 numbered 1, 2, 3 and level 2 numbered a, b, c?", "Làm sao để mức 1 đánh 1, 2, 3 và mức 2 đánh a, b, c?", "Mức 1 là ol type=\"1\"; mỗi mức 2 là ol type=\"a\" nằm trong li của mức 1."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Tạo danh sách và xem trước (Python)", en: "Building and previewing a list (Python)" },
      khoi: [
        { p: { vi: "Gõ các mục cách nhau dấu phẩy, sau dấu ; là loại danh sách: `ol [type] [start]` hoặc `ul [disc/circle/square/none]`. Chương trình in mã HTML và cách trình duyệt đánh số.", en: "Type items separated by commas, then after ; the list kind: `ol [type] [start]` or `ul [disc/circle/square/none]`. The program prints the HTML and how the browser numbers it." } },
        { py: "# Build an HTML list and preview it: items; kind [type] [start]\ndef roman(n):\n    vals = [(10, \"x\"), (9, \"ix\"), (5, \"v\"), (4, \"iv\"), (1, \"i\")]\n    s = \"\"\n    for v, r in vals:\n        while n >= v:\n            s += r\n            n -= v\n    return s\n\ndef label(n, t):\n    if t == \"a\": return chr(96 + n)\n    if t == \"A\": return chr(64 + n)\n    if t == \"i\": return roman(n)\n    if t == \"I\": return roman(n).upper()\n    return str(n)\n\nline = input(\"Items; ol/ul [type] [start]: \")\nitems_part, _, opts = line.partition(\";\")\nitems = [x.strip() for x in items_part.split(\",\") if x.strip()]\nopts = opts.split() or [\"ol\"]\nkind = opts[0]\nif kind == \"ul\":\n    mark = opts[1] if len(opts) > 1 else \"disc\"\n    signs = {\"disc\": \"•\", \"circle\": \"o\", \"square\": \"▪\", \"none\": \" \"}\n    print('<ul style=\"list-style-type: ' + mark + ';\">')\n    for it in items:\n        print(\"  <li>\" + it + \"</li>\")\n    print(\"</ul>\")\n    print(\"Preview:\")\n    for it in items:\n        print(\"  \" + signs.get(mark, \"?\") + \" \" + it)\nelse:\n    t = opts[1] if len(opts) > 1 else \"1\"\n    start = int(opts[2]) if len(opts) > 2 else 1\n    attrs = ' type=\"' + t + '\"' if t != \"1\" else \"\"\n    attrs += ' start=\"' + str(start) + '\"' if start != 1 else \"\"\n    print(\"<ol\" + attrs + \">\")\n    for it in items:\n        print(\"  <li>\" + it + \"</li>\")\n    print(\"</ol>\")\n    print(\"Preview:\")\n    for k, it in enumerate(items):\n        print(\"  \" + label(start + k, t) + \". \" + it)", vao: "Maths, Literature, English; ol A 3" },
        { p: { vi: "Thử: `Physics, Chemistry, Biology; ol i 4` và `IT, Marketing, Design; ul square`.", en: "Try: `Physics, Chemistry, Biology; ol i 4` and `IT, Marketing, Design; ul square`." } }
      ],
      giang: [["Change type and start and watch the labels change.", "Đổi type và start, xem nhãn thay đổi."]],
      lenh: [["Make a list that shows IV, V, VI.", "Tạo danh sách hiện IV, V, VI."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · 2a. Cấu trúc bảng", en: "Period 1 · 2a. Table structure" },
      tieu: { vi: "Cấu trúc HTML của bảng", en: "The HTML structure of a table" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Thẻ", en: "Tag" }, { vi: "Ý nghĩa", en: "Meaning" }],
            hang: [
              ["<table>", { vi: "Bọc toàn bộ bảng", en: "Wraps the whole table" }],
              ["<caption>", { vi: "Tiêu đề bảng, ngay sau <table>", en: "Table title, right after <table>" }],
              ["<tr>", { vi: "Một hàng (table row)", en: "A row (table row)" }],
              ["<th>", { vi: "Ô tiêu đề: đậm, căn giữa", en: "Header cell: bold, centred" }],
              ["<td>", { vi: "Ô dữ liệu (table data)", en: "Data cell (table data)" }]
            ] } },
          { p: { vi: "Bảng tạo theo từng hàng: table → tr → th/td. Số ô trong hàng quyết định số cột.", en: "Tables are built row by row: table → tr → th/td. The number of cells sets the columns." } }],
          [{ ma: "<table border=\"1\">\n  <tr><th>Món ăn</th><th>Đơn giá</th><th>Số lượng</th><th>Thành tiền</th></tr>\n  <tr><td>Thịt xiên</td><td>10k</td><td>3</td><td>30k</td></tr>\n  <tr><td>Cá viên</td><td>5k</td><td>6</td><td>30k</td></tr>\n</table>" },
          { p: { vi: "Bỏ border thì bảng không có viền.", en: "Without border, the table has no lines." } }]
        ] }
      ],
      giang: [["tr is table row, th is table header, td is table data.", "tr là hàng, th là ô tiêu đề, td là ô dữ liệu."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Mỗi mục danh sách nằm trong thẻ li.", en: "Each list item is inside an li tag.", dung: true },
          { vi: "Danh sách con đặt sau thẻ </li> của mục cha.", en: "A sub-list goes after the parent's </li>.", dung: false, giai: { vi: "Phải đặt bên trong, trước </li>.", en: "It goes inside, before </li>." } },
          { vi: "dt là tên mục, dd là phần mô tả.", en: "dt is the term; dd is the description.", dung: true },
          { vi: "td là một hàng của bảng.", en: "td is a table row.", dung: false, giai: { vi: "tr là hàng, td là ô dữ liệu.", en: "tr is a row; td is a data cell." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2b. Gộp ô và định dạng bảng", en: "Period 2 · 2b. Merging cells and formatting" },
      tieu: { vi: "Gộp ô bằng rowspan, colspan", en: "Merging cells with rowspan and colspan" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Thuộc tính", en: "Attribute" }, { vi: "Ý nghĩa", en: "Meaning" }],
            hang: [
              ["rowspan=\"2\"", { vi: "Ô chiếm 2 hàng (theo chiều dọc)", en: "The cell spans 2 rows (vertical)" }],
              ["colspan=\"3\"", { vi: "Ô chiếm 3 cột (theo chiều ngang)", en: "The cell spans 3 columns (horizontal)" }],
              ["border, cellspacing, cellpadding", { vi: "Viền, khoảng cách giữa ô, khoảng đệm trong ô", en: "Border, space between cells, padding inside cells" }],
              ["align, bgcolor", { vi: "Căn lề, màu nền", en: "Alignment, background colour" }],
              ["style", { vi: "Định dạng CSS: border, width, height, color", en: "CSS formatting: border, width, height, color" }]
            ] } },
          { hinh: "tin12-bai09/tin12-h09-2.svg", alt: "Gộp ô trong bảng điểm", chu: { vi: "Hình 9.2. Gộp ô bằng rowspan và colspan trong bảng điểm", en: "Figure 9.2. rowspan and colspan in a mark sheet" } }],
          [{ ma: "<table border=\"1\" cellspacing=\"0\">\n  <caption>Bảng điểm</caption>\n  <tr>\n    <th rowspan=\"2\">Họ và tên</th>\n    <th colspan=\"3\">Điểm thi</th>\n  </tr>\n  <tr><td>Toán</td><td>Vật lí</td><td>Hoá học</td></tr>\n  <tr><td>Nguyễn Văn An</td><td>8.5</td><td>7.0</td><td>9.0</td></tr>\n</table>" },
          { p: { vi: "Hàng 1 chỉ viết 2 ô; hàng 2 chỉ viết 3 ô vì cột đầu đã bị ô Họ và tên chiếm.", en: "Row 1 has only 2 cells; row 2 has only 3 because Name already fills the first column." } }]
        ] }
      ],
      giang: [["Row span goes down. Column span goes across.", "rowspan đi xuống. colspan đi ngang."]],
      hoiGV: [["The columns are uneven and the text touches the border. How do we fix it?", "Các cột rộng hẹp khác nhau, chữ sát viền. Sửa thế nào?", "Đặt width cho ô; đặt cellpadding cho bảng (hoặc padding trong style)."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Kiểm tra số cột khi gộp ô (Python)", en: "Checking columns when merging cells (Python)" },
      khoi: [
        { p: { vi: "Gõ các hàng cách nhau ; và các ô cách nhau |. Ghi {r2} để gộp 2 hàng, {c3} để gộp 3 cột. Chương trình tính mỗi hàng phủ bao nhiêu cột và in mã HTML.", en: "Type rows separated by ; and cells by |. Write {r2} to span 2 rows and {c3} to span 3 columns. The program works out how many columns each row covers and prints the HTML." } },
        { py: "# Check cell counts in a table with rowspan {r2} and colspan {c3}\nimport re\n\ntext = input(\"Rows (; between rows, | between cells): \")\nrows = [[c.strip() for c in r.split(\"|\")] for r in text.split(\";\") if r.strip()]\ntaken = {}          # (row, col) cells already filled by a rowspan\nwidths = []\nhtml = [\"<table border=\\\"1\\\">\"]\nfor r, cells in enumerate(rows):\n    col = 0\n    html.append(\"  <tr>\")\n    for cell in cells:\n        while (r, col) in taken:\n            col += 1\n        m = re.search(r\"\\{([rc])(\\d+)\\}\", cell)\n        name = re.sub(r\"\\{[rc]\\d+\\}\", \"\", cell).strip()\n        rs = cs = 1\n        attr = \"\"\n        if m and m.group(1) == \"r\":\n            rs = int(m.group(2)); attr = ' rowspan=\"' + str(rs) + '\"'\n        if m and m.group(1) == \"c\":\n            cs = int(m.group(2)); attr = ' colspan=\"' + str(cs) + '\"'\n        for dr in range(1, rs):\n            for dc in range(cs):\n                taken[(r + dr, col + dc)] = True\n        html.append(\"    <td\" + attr + \">\" + name + \"</td>\")\n        col += cs\n    while (r, col) in taken:\n        col += 1\n    widths.append(col)\n    html.append(\"  </tr>\")\nhtml.append(\"</table>\")\nprint(\"\\n\".join(html))\nfor r, w in enumerate(widths, 1):\n    print(\"Row\", r, \"covers\", w, \"columns\")\nif len(set(widths)) == 1:\n    print(\"OK: every row covers\", widths[0], \"columns\")\nelse:\n    print(\"ERROR: rows cover different numbers of columns - check the spans\")", vao: "Name{r2} | Marks{c3}; Maths | Physics | Chemistry; An | 8.5 | 7.0 | 9.0" },
        { p: { vi: "Thử viết thừa ô Name ở hàng 2 để thấy báo lỗi lệch cột.", en: "Try adding an extra Name cell in row 2 to see the column error." } }
      ],
      giang: [["If every row covers the same number of columns, the table is correct.", "Nếu mọi hàng phủ cùng số cột thì bảng đúng."]],
      lenh: [["Describe the club schedule table (Task 2) and check it with the program.", "Mô tả bảng lịch câu lạc bộ (Nhiệm vụ 2) và kiểm tra bằng chương trình."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Thực hành · Nhiệm vụ 1", en: "Period 2 · 3. Practice · Task 1" },
      tieu: { vi: "Tạo trang Danh sách Câu lạc bộ", en: "Making the Club list page" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Tiêu đề Danh sách Câu lạc bộ: `<h2>`.", en: "The heading Club list: `<h2>`." },
            { vi: "Hai nhóm THỂ THAO, NGHỆ THUẬT: `<ul>`.", en: "Two groups SPORTS and ARTS: `<ul>`." },
            { vi: "Các câu lạc bộ mỗi nhóm: `<ol>` đặt trong li của nhóm.", en: "The clubs in each group: an `<ol>` inside the group's li." },
            { vi: "Bộ môn của Võ (Karatedo, Taekwondo, Vovinam) và Âm nhạc (Thanh nhạc, Piano, Violin): `<ol>` mức 3.", en: "Martial arts (Karatedo, Taekwondo, Vovinam) and Music (Singing, Piano, Violin): a level-3 `<ol>`." },
            { vi: "Lưu danh_sach_clb.html (UTF-8), mở bằng trình duyệt.", en: "Save danh_sach_clb.html (UTF-8) and open it in a browser." }
          ] }],
          [{ kq: "Danh sach Cau lac bo\n • THE THAO\n     1. Bong da\n     2. Bong chuyen\n     3. Bong ro\n     4. Vo\n          1. Karatedo\n          2. Taekwondo\n          3. Vovinam\n     5. Boi\n • NGHE THUAT\n     1. Mi thuat\n     2. Nhiep anh\n     3. Am nhac\n          1. Thanh nhac\n          2. Piano\n          3. Violin\n     4. Khieu vu" }]
        ] }
      ],
      giang: [["Three levels: ul, then ol, then ol again.", "Ba mức: ul, rồi ol, rồi lại ol."]],
      lenh: [["Write the club list page.", "Viết trang danh sách câu lạc bộ."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 3. Thực hành · Nhiệm vụ 2", en: "Period 2 · 3. Practice · Task 2" },
      tieu: { vi: "Tạo bảng lịch hoạt động câu lạc bộ thể thao", en: "Making the sports club schedule table" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Tiêu đề bảng `<caption>`; `border=\"1\"`.", en: "Table title `<caption>`; `border=\"1\"`." },
            { vi: "7 hàng = 2 hàng tiêu đề + 5 câu lạc bộ; 7 cột = Câu lạc bộ + 5 ngày + Địa điểm.", en: "7 rows = 2 header rows + 5 clubs; 7 columns = Club + 5 days + Place." },
            { vi: "Hàng 1: 3 ô (Câu lạc bộ rowspan 2, Ngày trong tuần colspan 5, Địa điểm rowspan 2).", en: "Row 1: 3 cells (Club rowspan 2, Weekdays colspan 5, Place rowspan 2)." },
            { vi: "Hàng 2: 5 ô Thứ Hai đến Thứ Sáu.", en: "Row 2: 5 cells, Monday to Friday." },
            { vi: "5 hàng còn lại: mỗi hàng 7 ô, đánh x vào ngày hoạt động.", en: "The other 5 rows: 7 cells each, with x on the active days." }
          ] }],
          [{ hinh: "tin12-bai09/tin12-h09-3.svg", alt: "Bảng lịch hoạt động câu lạc bộ", chu: { vi: "Hình 9.3. Kết quả Nhiệm vụ 2 (mô phỏng)", en: "Figure 9.3. Task 2 result (simulated)" } }]
        ] }
      ],
      giang: [["Row 1 has three cells, row 2 has five, the others have seven.", "Hàng 1 có ba ô, hàng 2 năm ô, các hàng còn lại bảy ô."]],
      lenh: [["Build the 7 by 7 table.", "Tạo bảng 7 hàng 7 cột."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Lỗi thường gặp – Luyện tập", en: "Period 2 · Common mistakes and practice" },
      tieu: { vi: "Lỗi thường gặp và luyện tập", en: "Common mistakes and practice" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Đặt danh sách con sau </li> hoặc quên </li>: sai mức.", en: "Sub-list after </li> or a missing </li>: wrong level." },
            { vi: "Viết li trong table, hoặc td không nằm trong tr.", en: "li inside table, or td outside tr." },
            { vi: "Nhầm rowspan (dọc) với colspan (ngang).", en: "Mixing up rowspan (vertical) and colspan (horizontal)." },
            { vi: "Đã gộp ô mà vẫn viết đủ ô ở hàng bị chiếm: thừa ô, lệch cột.", en: "Writing all cells in a row already partly taken: extra cells, shifted columns." },
            { vi: "Dùng nháy cong type=“A”: trình duyệt không nhận.", en: "Curly quotes type=“A”: the browser ignores them." }
          ] }],
          [{ p: { vi: "**Luyện tập:** sửa bảng điểm, dùng style thay border: viền các ô hai dòng đầu màu xanh; chữ Toán đỏ, Vật lí vàng đậm (gold), Hoá học xanh lá.", en: "**Practice:** change the mark sheet to use style instead of border: blue borders on the first two rows; Maths red, Physics gold, Chemistry green." } },
          { ma: "<table style=\"border: 1px solid black; border-collapse: collapse;\">\n  ...\n  <td style=\"border: 1px solid blue; color: red;\">Toán</td>" },
          { p: { vi: "border-collapse: collapse làm viền các ô gộp thành một nét.", en: "border-collapse: collapse makes cell borders a single line." } }]
        ] }
      ],
      giang: [["Yellow is hard to read on white, so we use gold.", "Màu vàng khó đọc trên nền trắng nên ta dùng gold."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "ol và ul khác nhau thế nào?", en: "How are ol and ul different?" }, dap: { vi: "ol đánh số, chữ thứ tự; ul dùng dấu đầu dòng.", en: "ol numbers or letters items; ul uses bullets." } },
          { cau: { vi: "Kể ba thẻ của danh sách mô tả.", en: "Name the three tags of a description list." }, dap: { vi: "dl, dt, dd.", en: "dl, dt, dd." } },
          { cau: { vi: "Ô gộp 3 cột dùng thuộc tính nào?", en: "Which attribute merges 3 columns?" }, chon: [{ vi: "rowspan=\"3\"", en: "rowspan=\"3\"" }, { vi: "colspan=\"3\"", en: "colspan=\"3\"" }, { vi: "cellspacing=\"3\"", en: "cellspacing=\"3\"" }], dung: 1, dap: { vi: "colspan=\"3\".", en: "colspan=\"3\"." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Thẻ caption đặt ở đâu?", en: "Where does caption go?" }, dap: { vi: "Ngay sau thẻ mở table.", en: "Right after the opening table tag." } },
          { cau: { vi: "Đổi dấu ul thành ô vuông thế nào?", en: "How do you make ul bullets square?" }, dap: { vi: "style=\"list-style-type: square;\".", en: "style=\"list-style-type: square;\"." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "TABLE", hang: [
          { dap: "START", vt: 1, goiY: { vi: "Thuộc tính số bắt đầu của ol.", en: "The ol attribute for the first number." } },
          { dap: "CAPTION", vt: 1, goiY: { vi: "Tiêu đề bảng.", en: "The title of a table." } },
          { dap: "BULLET", vt: 0, goiY: { vi: "Dấu đầu dòng.", en: "The dot before a ul item." } },
          { dap: "CELL", vt: 3, goiY: { vi: "Ô của bảng.", en: "One box in a table." } },
          { dap: "NESTED", vt: 1, goiY: { vi: "Danh sách … lồng nhau.", en: "A … list sits inside another." } }
        ], loiKet: { vi: "TABLE – bảng giúp so sánh dữ liệu theo hàng, cột.", en: "TABLE – it lets us compare data in rows and columns." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "ol (type, start), ul (list-style-type), mỗi mục là li; dl gồm dt – dd; danh sách con đặt trong li của mục cha.", en: "ol (type, start), ul (list-style-type), each item is li; dl holds dt – dd; a sub-list goes inside the parent's li." },
          { vi: "Bảng: table → tr → th/td; caption là tiêu đề bảng.", en: "Table: table → tr → th/td; caption is the title." },
          { vi: "rowspan gộp theo hàng (dọc), colspan gộp theo cột (ngang); không viết lại ô đã bị chiếm.", en: "rowspan merges rows (vertical), colspan merges columns (horizontal); never rewrite a taken cell." }
        ] },
        { so: [
          { vi: "Vận dụng: viết chương trình Python nhận danh sách (họ tên, Toán, Lí, Hoá) và ghi tệp bang_diem.html có bảng điểm như mục 2b.", en: "Application: write a Python program that takes (name, Maths, Physics, Chemistry) records and writes bang_diem.html with a mark sheet like section 2b." },
          { vi: "Làm đề luyện tập Bài 9 trên Góc Lý Tin.", en: "Do the Lesson 9 practice test on Goc Ly Tin." },
          { vi: "Chuẩn bị Bài 10. Tạo liên kết.", en: "Prepare for Lesson 10. Making links." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 10. Tạo liên kết.", en: "See you in Lesson 10. Making links." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["How can we show the six majors more clearly?", "Làm sao trình bày sáu ngành rõ hơn?", "Use a list, one major per line (dùng danh sách)."]]}, "7": {"g": [["ol makes a numbered list; ul makes a list with bullets.", "ol tạo danh sách đánh số; ul tạo danh sách gạch đầu dòng."]], "t": [["list item", "/lɪst ˈaɪtəm/", "mục danh sách"], ["bullet", "/ˈbʊlɪt/", "dấu đầu dòng"]], "q": [["Which list would you use for the steps of a recipe?", "Danh sách nào dùng cho các bước nấu ăn?", "An ordered list, ol (danh sách có thứ tự)."]]}, "8": {"g": [["A nested list is a list inside a list item.", "Danh sách lồng là danh sách nằm trong một mục."]], "t": [["description list", "/dɪˈskrɪpʃn lɪst/", "danh sách mô tả"], ["term", "/tɜːm/", "thuật ngữ"]]}, "9": {"m": "Cho HS thử đổi ol thành ul và xem kết quả thay đổi."}, "10": {"g": [["A table has rows, tr, and cells, td or th.", "Bảng gồm các hàng tr và ô td hoặc th."]], "t": [["row", "/rəʊ/", "hàng"], ["cell", "/sel/", "ô"], ["header cell", "/ˈhedə sel/", "ô tiêu đề"]], "q": [["What is the difference between th and td?", "th và td khác nhau thế nào?", "th is a header cell, bold and centred; td is a normal cell."]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["rowspan merges cells down; colspan merges cells across.", "rowspan gộp ô theo chiều dọc; colspan gộp theo chiều ngang."]], "t": [["merge", "/mɜːdʒ/", "gộp"], ["column", "/ˈkɒləm/", "cột"]], "m": "Vẽ lưới ô trên bảng, tô các ô cần gộp rồi đếm để HS thấy cách tính."}, "13": {"q": [["Why does a row look too long after you add colspan?", "Vì sao một hàng bị thừa ô sau khi thêm colspan?", "You did not remove the cells that were merged (chưa xoá các ô đã bị gộp)."]]}, "14": {"l": [["Write the club list page and check it in the browser.", "Viết trang danh sách câu lạc bộ và kiểm tra trên trình duyệt."]]}, "15": {"l": [["Count the rows and columns before you start typing.", "Đếm số hàng, số cột trước khi gõ."]], "m": "Cho HS vẽ phác bảng trên giấy trước, đánh dấu ô gộp, rồi mới gõ mã."}, "16": {"m": "Cho HS đổi máy với bạn để tìm lỗi giúp nhau, nói lỗi bằng tiếng Anh."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["Which tags make a table row and a cell?", "Thẻ nào tạo hàng và ô của bảng?", "tr for a row; td or th for a cell."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
