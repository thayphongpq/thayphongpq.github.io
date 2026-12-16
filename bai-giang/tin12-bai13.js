/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 13. Khái niệm, vai trò của CSS · Chủ đề 4 · 2 tiết (tiết 2 có phần làm trang Lịch sử CSS trên máy)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai13.html (theo SGK Tin học 12 KNTT và bài giảng của thầy).
   Chưa đối chiếu với tệp PowerPoint Bài 13 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) và mã AI 12.C2.1 là tôi lấy theo các bài HTML trước;
   bài SGK không có mục thực hành riêng, tiết 2 dùng câu Vận dụng 2 (trang Lịch sử CSS) làm phần thực hành; slide AI là phần mở rộng;
   cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải.
   Hai chương trình Python tự viết, chỉ để minh hoạ: đọc một mẫu định dạng CSS, tách bộ chọn, khai báo và báo lỗi thường gặp; đếm số chỗ phải sửa
   khi đổi màu tiêu đề với CSS nội tuyến, CSS trong, CSS ngoài (Hoạt động 2).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai13/. */
window.BAI_GIANG = {
  ma: "tin12-bai13",
  tieuDe: { vi: "Bài 13. Khái niệm, vai trò của CSS", en: "Lesson 13. What CSS is and why we use it" },
  tomTat: "../tin-hoc/tin12-bai13.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · thầy đối chiếu PPCT giúp",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Notepad++ (hoặc Visual Studio Code) và trình duyệt; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A lab with Notepad++ (or Visual Studio Code) and a browser; TV (or projector); this bilingual slideshow." },
        { vi: "Bài đọc thêm Lịch sử CSS (SGK); phiếu từ vựng và Worksheet 13 (Phụ lục 2, 3).", en: "The History of CSS reading (textbook); the vocabulary handout and Worksheet 13 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi; tệp HTML của Bài 8.", en: "Informatics 12 textbook (Applied Informatics), notebook; the HTML file from Lesson 8." },
        { vi: "Ôn thuộc tính style và thẻ link.", en: "Revise the style attribute and the link tag." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: CSS (Cascading Style Sheets), selector, property, value đều là tiếng Anh, tên thuộc tính CSS là từ tiếng Anh thật (color, border), nên dạy được nhiều bằng tiếng Anh; bảng từ (slide 4), Worksheet 13. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc thuộc tính bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 3: CSS (Cascading Style Sheets), selector, property and value are English, and CSS properties are real English words (color, border), so much can be taught in English; word list (slide 4), Worksheet 13. New classes: Level 2 – teach in Vietnamese and read properties in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 13; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "style sheet", am: "/ˈstaɪl ʃiːt/", nghia: "bảng mẫu định dạng", cau: "One style sheet can style a whole website." },
        { tu: "selector", am: "/sɪˈlektə/", nghia: "bộ chọn", cau: "The selector h1 picks every main heading." },
        { tu: "declaration", am: "/ˌdekləˈreɪʃn/", nghia: "khai báo", cau: "Each declaration ends with a semicolon." },
        { tu: "property", am: "/ˈprɒpəti/", nghia: "thuộc tính", cau: "color is a CSS property." },
        { tu: "value", am: "/ˈvæljuː/", nghia: "giá trị", cau: "red is the value of color." },
        { tu: "internal", am: "/ɪnˈtɜːnl/", nghia: "bên trong (CSS trong)", cau: "Internal CSS goes in the style tag." },
        { tu: "external", am: "/ɪkˈstɜːnl/", nghia: "bên ngoài (CSS ngoài)", cau: "External CSS is a separate .css file." },
        { tu: "maintain", am: "/meɪnˈteɪn/", nghia: "bảo trì", cau: "CSS makes a website easy to maintain." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Đọc mẫu định dạng", en: "Reading a rule" }, mau: ["The selector is h1; the property color has the value red.", "This rule styles every paragraph."] },
          { chucNang: { vi: "So sánh ba cách", en: "Comparing the three ways" }, mau: ["External CSS works for many pages, while inline CSS works for one tag.", "Internal CSS is quicker for one page."] },
          { chucNang: { vi: "Nêu ích lợi", en: "Stating benefits" }, mau: ["CSS saves time because we write a rule once.", "If we change one file, the whole website changes."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên thuộc tính, kết quả hai chương trình và khi thảo luận Hoạt động 2.", en: "Ss use English when they read property names and program results and when they discuss Activity 2." }
      },
      c4: {
        content: { vi: "Khái niệm, đặc điểm CSS; cấu trúc mẫu định dạng (bộ chọn, vùng mô tả, thuộc tính: giá trị;); CSS trong, CSS ngoài, CSS nội tuyến; vai trò của CSS.", en: "What CSS is and its features; the structure of a rule (selector, declaration block, property: value;); internal, external and inline CSS; the role of CSS." },
        communication: { vi: "Dùng mẫu câu ở mục b để đọc mẫu định dạng, so sánh ba cách và nêu ích lợi.", en: "Use the frames in b) to read rules, compare the three ways and state benefits." },
        cognition: { vi: "So sánh số chỗ phải sửa giữa các cách; liên hệ Style trong Word với CSS.", en: "Compare how many edits each way needs; link Word Styles with CSS." },
        culture: { vi: "Website trường học; lịch sử CSS (Håkon Wium Lie, CERN, W3C).", en: "A school website; the history of CSS (Håkon Wium Lie, CERN, W3C)." }
      },
      phieu: {
        tomTat: [
          "CSS is a set of style rules written separately from HTML; HTML is for content and structure, CSS for look and layout.",
          "A rule: selector { property: value; ... }. Several selectors are separated by commas.",
          "Internal CSS: <style> in <head>. External CSS: a .css file plus <link rel=\"stylesheet\" href=\"...\">. Inline CSS: the style attribute of one tag.",
          "CSS saves time, keeps pages consistent, separates content from design and makes websites easy to maintain."
        ],
        viDu: {
          de: "Make every paragraph blue and every h1 and h2 heading have a 2px solid red border.",
          buoc: [
            "Step 1 – Paragraphs are p elements: p { color: blue; }",
            "Step 2 – h1 and h2 share one style, so list them with a comma: h1, h2 { ... }",
            "Step 3 – Add the declaration: h1, h2 { border: 2px solid red; }"
          ]
        },
        cau: [
          { loai: "chon", de: "Where does internal CSS go?", chon: ["In a .css file", "Between <style> tags in <head>", "In the style attribute", "After </html>"], dung: 1, dap: "B. Internal CSS is written between <style> tags inside <head>." },
          { loai: "ghep", de: "Match each part with its name.", cap: [["h1", "bộ chọn"], ["color", "thuộc tính"], ["red", "giá trị"], ["color: red;", "khai báo"]], dap: "1 – bộ chọn; 2 – thuộc tính; 3 – giá trị; 4 – khai báo." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "CSS is part of the HTML language.", dung: false }, { en: "Changing one external .css file can restyle a whole website.", dung: true }, { en: "A .css file must start with a <style> tag.", dung: false }, { en: "A CSS rule may be written on several lines.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "A website has 40 pages with 5 headings each, all styled inline. How many places must you edit to change the heading colour? With external CSS?", dap: "200 places inline; 1 place with external CSS." },
          { loai: "giaiThich", de: "Explain in English one way Word Styles are like CSS.", dap: "Both are named formats defined once and applied to many parts; change the style and every part using it changes." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 13; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được CSS là gì và đặc điểm của CSS.", en: "States what CSS is and its features." },
          { vi: "Đọc, viết đúng mẫu định dạng gồm bộ chọn và vùng mô tả.", en: "Reads and writes rules with a selector and a declaration block." },
          { vi: "Phân biệt và dùng được CSS trong, CSS ngoài, CSS nội tuyến.", en: "Tells apart and uses internal, external and inline CSS." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng selector, property, value, declaration.", en: "Uses selector, property, value and declaration correctly." },
          { vi: "So sánh bằng while, because.", en: "Compares with while and because." }
        ],
        exit: [
          { vi: "Viết mẫu định dạng làm mọi đoạn văn có chữ màu xanh dương.", en: "Write a rule that makes every paragraph blue." },
          { vi: "Viết thẻ link tới tệp css/kieu.css.", en: "Write the link tag for css/kieu.css." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: định dạng mười tiêu đề thế nào cho nhanh?", en: "Warm-up: how can we style ten headings quickly?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy cần một cách định dạng chung.", en: "Know the objectives; meet the key words; see the need for shared styles." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What is the problem with styling each heading?", "Định dạng từng tiêu đề có gì bất tiện?"]] },
          thucHien: { vi: "Cặp đôi thảo luận; chơi ghép thẻ.", en: "Pairs discuss; they play the matching game.", noi: [["We repeat the same style ten times.", "Phải viết lặp cùng định dạng mười lần."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["To change the colour, we must edit ten places.", "Muốn đổi màu phải sửa mười chỗ."]] },
          ketLuan: { vi: "GV dẫn vào CSS.", en: "T leads in to CSS.", noi: [["CSS lets us write it once.", "CSS cho phép viết một lần."]] }
        } },
      { ten: { vi: "Khái niệm và cấu trúc CSS", en: "What CSS is and how a rule looks" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Hiểu CSS, đặc điểm; đọc, viết được mẫu định dạng.", en: "Understand CSS and its features; read and write rules." },
        noiDung: { vi: "Hoạt động 1; khái niệm, đặc điểm; cấu trúc mẫu định dạng; chương trình đọc mẫu định dạng.", en: "Activity 1; the idea and features; the structure of a rule; the rule reader program." },
        sanPham: { vi: "Nhận xét Hoạt động 1; các mẫu định dạng tự viết.", en: "Activity 1 comments; self-written rules." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu Hoạt động 1 (slide 7), giảng khái niệm (slide 8), cấu trúc (slide 9), chạy chương trình (slide 10).", en: "T sets Activity 1 (slide 7), explains the idea (slide 8) and the structure (slide 9) and runs the program (slide 10).", noi: [["Selector, then curly brackets, then property colon value semicolon.", "Bộ chọn, ngoặc nhọn, thuộc tính hai chấm giá trị chấm phẩy."]] },
          thucHien: { vi: "HS so sánh hai đoạn mã, viết mẫu định dạng, sửa lỗi.", en: "Ss compare the two codes, write rules and fix errors.", noi: [["The selector is h1; the value is red.", "Bộ chọn là h1; giá trị là red."]] },
          baoCao: { vi: "HS trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Ss present; the class plays true/false (slide 11).", noi: [["CSS is not HTML; it is a separate language.", "CSS không phải HTML; đó là ngôn ngữ riêng."]] },
          ketLuan: { vi: "GV chốt cấu trúc mẫu định dạng.", en: "T sums up the structure of a rule.", noi: [["Colon inside, semicolon at the end.", "Hai chấm ở giữa, chấm phẩy ở cuối."]] }
        } },
      { ten: { vi: "Ba cách thiết lập; vai trò; làm trang Lịch sử CSS", en: "Three ways; the role of CSS; the History of CSS page" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Phân biệt ba cách thiết lập CSS; nêu vai trò CSS; định dạng một trang bằng CSS.", en: "Tell the three ways apart; state the role of CSS; style a page with CSS." },
        noiDung: { vi: "CSS trong, ngoài, nội tuyến; Hoạt động 2 và chương trình đếm chỗ sửa; vai trò; trang Lịch sử CSS; lỗi thường gặp, luyện tập.", en: "Internal, external and inline CSS; Activity 2 and the edit counter; the role of CSS; the History of CSS page; common mistakes and practice." },
        sanPham: { vi: "Tệp lich-su-css.html (và kieu.css).", en: "lich-su-css.html (and kieu.css)." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng ba cách (slide 12), nêu Hoạt động 2, chạy chương trình (slide 13), giảng vai trò (slide 14), giao làm trang (slide 15), luyện tập (slide 16).", en: "T explains the three ways (slide 12), sets Activity 2 and runs the program (slide 13), explains the role (slide 14) and sets the page (slide 15) and practice (slide 16).", noi: [["External CSS works for many pages at once.", "CSS ngoài dùng cho nhiều trang cùng lúc."]] },
          thucHien: { vi: "HS thảo luận, làm trang Lịch sử CSS, chuyển sang CSS ngoài.", en: "Ss discuss, build the History of CSS page and move it to external CSS.", noi: [["If we change one file, all fifty pages change.", "Sửa một tệp thì cả năm mươi trang đổi theo."]] },
          baoCao: { vi: "Vài HS chiếu trang.", en: "Some Ss show their pages.", noi: [["My content box is 80 percent wide.", "Khung nội dung của em rộng 80%."]] },
          ketLuan: { vi: "GV chốt vai trò của CSS.", en: "T sums up the role of CSS.", noi: [["Content in HTML, design in CSS.", "Nội dung ở HTML, hình thức ở CSS."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ SHEET.", en: "A 6-box game; the SHEET crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá SHEET.", en: "Mystery box answers; the keyword SHEET." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; so sánh Style trong Word với CSS; chuẩn bị Bài 14.", en: "Key points; comparing Word Styles with CSS; preparing for Lesson 14." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 14 (slide 20).", en: "T comments and asks Ss to prepare Lesson 14 (slide 20).", noi: [["Next lesson we style text with CSS.", "Bài sau ta định dạng văn bản bằng CSS."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính", en: "Topic 4. Solving problems with the help of computers" },
      tieu: { vi: "Bài 13. Khái niệm, vai trò của CSS", en: "Lesson 13. What CSS is and why we use it" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. HTML gives a page its content.", "Chào cả lớp. HTML tạo nội dung cho trang."],
        ["Today we meet CSS, which gives the page its look.", "Hôm nay ta làm quen CSS, thứ tạo nên vẻ ngoài của trang."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết CSS là gì và đặc điểm của ngôn ngữ CSS.", en: "Know what CSS is and its features." },
          { vi: "Đọc và viết được mẫu định dạng gồm bộ chọn và vùng mô tả.", en: "Read and write rules with a selector and a declaration block." },
          { vi: "Phân biệt CSS trong, CSS ngoài, CSS nội tuyến; hiểu vai trò của CSS.", en: "Tell internal, external and inline CSS apart; understand the role of CSS." }
        ] }
      ],
      giang: [["By the end, one file can style your whole website.", "Cuối bài, một tệp có thể định dạng cả website của em."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Tổ chức website gọn gàng: tách nội dung và hình thức.", en: "Organise a website neatly: keep content and design apart." }],
            [{ vi: "AI", en: "AI" }, "12.C2.1", { vi: "Nhờ AI giải thích một mẫu định dạng lạ, rồi tự thử lại trên trình duyệt.", en: "Ask AI to explain an unfamiliar rule, then test it yourself in a browser." }]
          ] } }
      ],
      giang: [["Always test AI answers in the browser.", "Luôn thử lại câu trả lời của AI trên trình duyệt."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["style sheet", "/ˈstaɪl ʃiːt/", "bảng mẫu định dạng"],
            ["selector", "/sɪˈlektə/", "bộ chọn"],
            ["declaration", "/ˌdekləˈreɪʃn/", "khai báo"],
            ["property", "/ˈprɒpəti/", "thuộc tính"],
            ["value", "/ˈvæljuː/", "giá trị"],
            ["internal", "/ɪnˈtɜːnl/", "bên trong (CSS trong)"],
            ["external", "/ɪkˈstɜːnl/", "bên ngoài (CSS ngoài)"],
            ["maintain", "/meɪnˈteɪn/", "bảo trì"]
          ] } }
      ],
      tu: [["selector", "/sɪˈlektə/", "bộ chọn"], ["declaration", "/ˌdekləˈreɪʃn/", "khai báo"]],
      giang: [["CSS stands for Cascading Style Sheets.", "CSS là viết tắt của Cascading Style Sheets."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Định dạng mười tiêu đề thế nào cho nhanh?", en: "How can we style ten headings quickly?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Một trang có mười tiêu đề h2, em muốn tất cả có chữ đỏ, căn giữa. Định dạng riêng từng tiêu đề sẽ gặp khó khăn gì?", en: "A page has ten h2 headings and you want them all red and centred. What is hard about styling each one separately?" } }],
          [{ hoi: { cau: { vi: "Cách nào tốt nhất?", en: "Which way is best?" }, chon: [{ vi: "Viết style vào cả mười thẻ", en: "Write style in all ten tags" }, { vi: "Viết một mẫu định dạng cho h2", en: "Write one rule for h2" }, { vi: "Chụp ảnh tiêu đề rồi chèn ảnh", en: "Use pictures of the headings" }], dung: 1, giai: { vi: "Một mẫu cho bộ chọn h2 áp dụng cho mọi tiêu đề h2; muốn đổi chỉ sửa một chỗ.", en: "One rule for h2 styles every h2; to change it, edit one place." } } }]
        ] }
      ],
      giang: [["Think: what if the teacher wants blue next week?", "Nghĩ xem: tuần sau thầy muốn màu xanh thì sao?"]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["style sheet", "bảng mẫu định dạng"],
          ["selector", "bộ chọn"],
          ["property", "thuộc tính"],
          ["value", "giá trị"],
          ["external", "bên ngoài"],
          ["maintain", "bảo trì"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Hoạt động 1", en: "Period 1 · 1. Activity 1" },
      tieu: { vi: "So sánh hai cách định dạng", en: "Comparing two ways of styling" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Cách 1** – định dạng trong từng thẻ:", en: "**Way 1** – style inside each tag:" } },
          { ma: "<h2 style=\"color: red; text-align: center;\">Mở đầu</h2>\n<h2 style=\"color: red; text-align: center;\">Nội dung</h2>\n<h2 style=\"color: red; text-align: center;\">Kết luận</h2>" }],
          [{ p: { vi: "**Cách 2** – một mẫu chung trong head:", en: "**Way 2** – one shared rule in head:" } },
          { ma: "<style>\n  h2 {\n    color: red;\n    text-align: center;\n  }\n</style>\n...\n<h2>Mở đầu</h2>\n<h2>Nội dung</h2>\n<h2>Kết luận</h2>" }]
        ] },
        { p: { vi: "Cách 2 tách riêng định dạng: viết một lần, tự áp dụng cho mọi h2; mã HTML gọn, đổi màu chỉ sửa một dòng. Đó là cách làm của CSS.", en: "Way 2 keeps the style apart: written once, it applies to every h2; the HTML stays short and one line changes the colour. That is how CSS works." } }
      ],
      giang: [["Which code is shorter and easier to change?", "Đoạn mã nào ngắn hơn, dễ sửa hơn?"]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1. Khái niệm CSS", en: "Period 1 · 1. What CSS is" },
      tieu: { vi: "CSS là gì? Đặc điểm của CSS", en: "What is CSS? Its features" },
      khoi: [
        { cot: [
          [{ p: { vi: "**CSS** (Cascading Style Sheets) là tập hợp các mẫu định dạng viết độc lập với mã HTML, dùng để định dạng các phần tử HTML tương ứng.", en: "**CSS** (Cascading Style Sheets) is a set of style rules written separately from HTML and used to style matching HTML elements." } },
          { ds: [
            { vi: "Ngôn ngữ riêng, cú pháp riêng, độc lập với HTML.", en: "A separate language with its own syntax." },
            { vi: "Định nghĩa một lần, dùng nhiều lần, cho nhiều phần tử và nhiều trang.", en: "Defined once, used many times, for many elements and pages." },
            { vi: "HTML lo nội dung, cấu trúc; CSS lo bố cục, hình thức (phông, màu, khoảng cách, viền…).", en: "HTML handles content and structure; CSS handles layout and look (fonts, colours, spacing, borders…)." }
          ] }],
          [{ hoi: { cau: { vi: "CSS có phải là HTML không?", en: "Is CSS the same as HTML?" }, chon: [{ vi: "Có", en: "Yes" }, { vi: "Không, là ngôn ngữ riêng phối hợp với HTML", en: "No, it is a separate language that works with HTML" }], dung: 1, giai: { vi: "CSS định dạng; HTML mô tả nội dung, cấu trúc.", en: "CSS styles; HTML describes content and structure." } } },
          { p: { vi: "Mẫu định dạng viết trên một hay nhiều dòng đều được; trình duyệt bỏ qua dấu cách, xuống dòng thừa.", en: "A rule can be on one line or many; the browser ignores extra spaces and line breaks." } }]
        ] }
      ],
      giang: [["Cascading means styles flow down and combine.", "Cascading nghĩa là các định dạng xếp chồng, kết hợp với nhau."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2a. Cấu trúc mẫu định dạng", en: "Period 1 · 2a. The structure of a rule" },
      tieu: { vi: "Bộ chọn và vùng mô tả", en: "Selector and declaration block" },
      khoi: [
        { cot: [
          [{ ma: "bộ_chọn {\n  thuộc_tính_1: giá_trị_1;\n  thuộc_tính_2: giá_trị_2;\n}" },
          { ds: [
            { vi: "**Bộ chọn:** phần tử được định dạng (ở bài này là tên thẻ: h1, p, body).", en: "**Selector:** the elements to style (in this lesson, tag names: h1, p, body)." },
            { vi: "**Vùng mô tả** trong ngoặc nhọn: các khai báo `thuộc_tính: giá_trị;`.", en: "**Declaration block** in curly brackets: declarations `property: value;`." },
            { vi: "Nhiều bộ chọn cách nhau dấu phẩy; chú thích đặt giữa /* và */.", en: "Several selectors are separated by commas; comments go between /* and */." }
          ] }],
          [{ hinh: "tin12-bai13/tin12-h13-1.svg", alt: "Cấu trúc một mẫu định dạng CSS", chu: { vi: "Hình 13.1. Cấu trúc một mẫu định dạng CSS", en: "Figure 13.1. The structure of a CSS rule" } },
          { ma: "h1 {\n  color: red;\n  border: 2px solid blue;\n  font-family: Tahoma;\n}\nh1, h2, h3 {color: red;}" }]
        ] }
      ],
      giang: [["Colon between property and value; semicolon after each declaration.", "Hai chấm giữa thuộc tính và giá trị; chấm phẩy sau mỗi khai báo."]],
      hoiGV: [["Explain h1, h2, h3 {border: 2px solid red;}.", "Giải thích h1, h2, h3 {border: 2px solid red;}.", "Ba loại tiêu đề có cùng khung viền nét liền, màu đỏ, dày 2px."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Đọc một mẫu định dạng (Python)", en: "Reading a CSS rule (Python)" },
      khoi: [
        { p: { vi: "Gõ một mẫu định dạng trên một dòng. Chương trình tách bộ chọn, từng khai báo và báo lỗi: dấu bằng thay dấu hai chấm, thiếu dấu chấm phẩy, thiếu dấu phẩy giữa các bộ chọn.", en: "Type a rule on one line. The program splits the selectors and declarations and reports errors: = instead of :, a missing semicolon, a missing comma between selectors." } },
        { py: "# CSS rule reader: selector { property: value; ... }\nimport re\nrule = input(\"CSS rule: \")\nif rule.count(\"{\") != 1 or rule.count(\"}\") != 1:\n    print(\"ERROR: a rule needs exactly one { and one }\")\nelse:\n    sel, body = rule.split(\"{\")\n    body = body.split(\"}\")[0]\n    sel = sel.strip()\n    if \" \" in sel and \",\" not in sel:\n        print(\"WARNING: '\" + sel + \"' has no comma. To style both, write\", \", \".join(sel.split()))\n    selectors = [s.strip() for s in sel.split(\",\")]\n    print(\"Selectors:\", \" | \".join(selectors))\n    errors = 0\n    for d in body.split(\";\"):\n        d = d.strip()\n        if d == \"\":\n            continue\n        if \":\" not in d:\n            print(\"  ERROR:\", d, \"-> use a colon, e.g. color: red\")\n            errors += 1\n        elif len(re.findall(r\"[a-z-]+\\s*:\", d)) > 1:\n            print(\"  ERROR:\", d, \"-> missing ; between two declarations\")\n            errors += 1\n        else:\n            prop, value = [x.strip() for x in d.split(\":\", 1)]\n            print(\"  property:\", prop.ljust(16), \"value:\", value)\n    print(\"Declarations with errors:\", errors)\n    if errors == 0:\n        print(\"Every\", \", \".join(\"<\" + s + \">\" for s in selectors), \"element gets this style.\")", vao: "h1, h2 { color: red; border: 2px solid blue; font-family: Tahoma }" },
        { p: { vi: "Thử: `h1 h2 { color = red; text-align: center font-size: 20px; }`.", en: "Try: `h1 h2 { color = red; text-align: center font-size: 20px; }`." } }
      ],
      giang: [["The browser skips a wrong declaration without any message.", "Trình duyệt bỏ qua khai báo sai mà không báo gì."]],
      lenh: [["Find and fix the three errors.", "Tìm và sửa ba lỗi."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "CSS chính là ngôn ngữ HTML.", en: "CSS is the HTML language.", dung: false, giai: { vi: "CSS là ngôn ngữ riêng, độc lập với HTML.", en: "CSS is a separate language." } },
          { vi: "Trong p {color: blue;}, p là bộ chọn.", en: "In p {color: blue;}, p is the selector.", dung: true },
          { vi: "Giữa thuộc tính và giá trị là dấu bằng.", en: "A property and its value are joined by =.", dung: false, giai: { vi: "Phải là dấu hai chấm.", en: "It must be a colon." } },
          { vi: "Một mẫu định dạng có thể dùng cho nhiều trang.", en: "One rule can be used by many pages.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2b. Các cách thiết lập CSS", en: "Period 2 · 2b. Ways to add CSS" },
      tieu: { vi: "CSS trong, CSS ngoài, CSS nội tuyến", en: "Internal, external and inline CSS" },
      khoi: [
        { cot: [
          [{ ma: "<!-- CSS trong: trong head -->\n<style>\n  h1 {color: red; text-align: center;}\n  p {color: blue;}\n</style>\n\n/* CSS ngoài: tệp kieu.css, không có thẻ style */\nh1 {color: red; text-align: center;}\n\n<!-- trang HTML liên kết tới tệp -->\n<link rel=\"stylesheet\" href=\"kieu.css\">\n\n<!-- CSS nội tuyến -->\n<p style=\"color: red; font-size: 20px;\">Đoạn văn chữ đỏ.</p>" }],
          [{ bang: {
            dau: ["—", { vi: "Trong", en: "Internal" }, { vi: "Ngoài", en: "External" }, { vi: "Nội tuyến", en: "Inline" }],
            hang: [
              [{ vi: "Vị trí", en: "Where" }, { vi: "Thẻ style trong head", en: "style tag in head" }, { vi: "Tệp .css + thẻ link", en: ".css file + link tag" }, { vi: "Thuộc tính style", en: "style attribute" }],
              [{ vi: "Phạm vi", en: "Scope" }, { vi: "Một trang", en: "One page" }, { vi: "Mọi trang liên kết", en: "Every linked page" }, { vi: "Một thẻ", en: "One tag" }]
            ] } },
          { hinh: "tin12-bai13/tin12-h13-2.svg", alt: "Ba cách thiết lập CSS", chu: { vi: "Hình 13.2. Ba cách thiết lập CSS", en: "Figure 13.2. Three ways to add CSS" } }]
        ] }
      ],
      giang: [["href in link is a relative path, like css/kieu.css.", "href trong link là đường dẫn tương đối, như css/kieu.css."]],
      hoiGV: [["To style many pages at once, which way do you use?", "Muốn định dạng nhiều trang cùng lúc, dùng cách nào?", "CSS ngoài: viết tệp .css, mỗi trang thêm <link rel=\"stylesheet\" href=\"kieu.css\">."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Hoạt động 2 · Thực hành", en: "Period 2 · Activity 2 · Hands-on" },
      tieu: { vi: "Phải sửa bao nhiêu chỗ? (Python)", en: "How many places to edit? (Python)" },
      khoi: [
        { p: { vi: "**Hoạt động 2.** Website trường có 50 trang dùng chung kieu.css. Muốn đổi màu mọi tiêu đề từ xanh sang đỏ thì phải sửa bao nhiêu chỗ với CSS ngoài? Với CSS nội tuyến?", en: "**Activity 2.** A school website has 50 pages sharing kieu.css. To change every heading from blue to red, how many places must you edit with external CSS? With inline CSS?" } },
        { p: { vi: "Gõ số trang, số tiêu đề mỗi trang:", en: "Type the number of pages and headings per page:" } },
        { py: "# Change every heading colour: how many places must you edit?\npages, per_page = [int(x) for x in input(\"Pages, headings per page: \").split(\",\")]\ninline = pages * per_page\ninternal = pages\nexternal = 1\nprint(\"Inline CSS   (style in every tag): \", inline, \"edits\")\nprint(\"Internal CSS (<style> in each page):\", internal, \"edits\")\nprint(\"External CSS (one .css file):       \", external, \"edit\")\nprint(\"External CSS saves\", inline - external, \"edits compared with inline CSS.\")", vao: "50, 6" }
      ],
      giang: [["One edit or three hundred: that is the power of external CSS.", "Một chỗ hay ba trăm chỗ: đó là sức mạnh của CSS ngoài."]],
      lenh: [["Try 20 pages with 4 headings each.", "Thử 20 trang, mỗi trang 4 tiêu đề."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Vai trò của CSS", en: "Period 2 · 3. The role of CSS" },
      tieu: { vi: "Vai trò, ý nghĩa của CSS", en: "Why CSS matters" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Tiết kiệm:** thiết lập một lần, dùng nhiều lần, cho nhiều phần tử, nhiều trang; mã HTML gọn.", en: "**Saves time:** set once, use many times for many elements and pages; short HTML." },
            { vi: "**Thống nhất:** một kiểu chung cho cả trang, cả website, trông chuyên nghiệp.", en: "**Consistent:** one style for the page or website; it looks professional." },
            { vi: "**Tách nội dung và hình thức:** thiết kế độc lập, nhiều người cùng làm thuận tiện.", en: "**Separates content and design:** design on its own; teamwork is easier." },
            { vi: "**Dễ bảo trì, nâng cấp:** đổi hình thức chỉ sửa CSS, không động tới nội dung.", en: "**Easy to maintain:** change the look in CSS without touching the content." }
          ] }],
          [{ hoi: { cau: { vi: "Muốn mọi đoạn văn chữ xanh dương thì viết thế nào?", en: "How do you make every paragraph blue?" }, chon: [{ vi: "p {color: blue;}", en: "p {color: blue;}" }, { vi: "p = blue", en: "p = blue" }, { vi: "<p blue>", en: "<p blue>" }], dung: 0, giai: { vi: "Đoạn văn là phần tử p; khai báo color: blue;.", en: "Paragraphs are p elements; the declaration is color: blue;." } } }]
        ] }
      ],
      giang: [["Content in HTML, design in CSS.", "Nội dung ở HTML, hình thức ở CSS."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Vận dụng", en: "Period 2 · Practice · Application" },
      tieu: { vi: "Trang Lịch sử CSS định dạng bằng CSS", en: "The History of CSS page styled with CSS" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Tạo lich-su-css.html, nội dung theo bài đọc thêm trong SGK.", en: "Create lich-su-css.html from the textbook reading." },
            { vi: "Nền trang xanh nhạt (powderblue).", en: "A light blue page background (powderblue)." },
            { vi: "Nội dung trong khung div viền xanh, rộng 80%, ở giữa trang.", en: "Content in a div with a blue border, 80% wide, centred." },
            { vi: "Đoạn văn thụt đầu dòng 15px, căn đều hai bên.", en: "Paragraphs indented 15px and justified." },
            { vi: "Chuyển ba mẫu sang tệp kieu.css, thay khối style bằng thẻ link.", en: "Move the three rules to kieu.css and replace the style block with a link tag." }
          ] }],
          [{ ma: "<style>\n  body { background-color: powderblue; }\n  div {\n    width: 80%;\n    margin: auto;\n    padding: 20px;\n    border: 2px solid blue;\n  }\n  p { text-indent: 15px; text-align: justify; }\n</style>" },
          { hinh: "tin12-bai13/tin12-h13-3.svg", alt: "Kết quả trang Lịch sử CSS", chu: { vi: "Hình 13.3. Trang Lịch sử CSS (mô phỏng)", en: "Figure 13.3. The History of CSS page (simulated)" } }]
        ] }
      ],
      giang: [["CSS was proposed by Håkon Wium Lie in 1994; CSS1 came out in 1996.", "CSS do Håkon Wium Lie đề xuất năm 1994; CSS1 ra đời năm 1996."]],
      lenh: [["Build the page, then switch it to external CSS.", "Làm trang rồi chuyển sang CSS ngoài."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Lỗi thường gặp – Luyện tập", en: "Period 2 · Common mistakes and practice" },
      tieu: { vi: "Lỗi thường gặp và luyện tập", en: "Common mistakes and practice" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "color = red; hoặc quên ; giữa hai khai báo: khai báo bị bỏ qua.", en: "color = red; or a missing ; between declarations: the declaration is ignored." },
            { vi: "Thiếu } đóng: các mẫu sau bị đọc sai.", en: "A missing }: the following rules are misread." },
            { vi: "Viết thẻ style trong tệp .css.", en: "Putting a style tag inside a .css file." },
            { vi: "Sai tên, sai đường dẫn tệp trong href của link.", en: "A wrong file name or path in the link href." },
            { vi: "Viết h1 h2 {...} thay cho h1, h2 {...}.", en: "Writing h1 h2 {...} instead of h1, h2 {...}." }
          ] }],
          [{ p: { vi: "**Luyện tập.** Đúng hay sai: chỉ cần sửa một tệp CSS có thể thay đổi định dạng của nhiều trang, thậm chí cả website?", en: "**Practice.** True or false: editing one CSS file can restyle many pages, even a whole website?" } },
          { p: { vi: "**Đúng**: tệp CSS ngoài quy định định dạng cho mọi trang liên kết tới nó.", en: "**True**: an external CSS file styles every page that links to it." } }]
        ] }
      ],
      giang: [["Without the comma, h1 h2 means something else; we meet it in Lesson 15.", "Thiếu dấu phẩy, h1 h2 có nghĩa khác; ta học ở Bài 15."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "CSS là viết tắt của gì?", en: "What does CSS stand for?" }, dap: { vi: "Cascading Style Sheets.", en: "Cascading Style Sheets." } },
          { cau: { vi: "Mẫu định dạng gồm hai phần nào?", en: "What are the two parts of a rule?" }, dap: { vi: "Bộ chọn và vùng mô tả.", en: "The selector and the declaration block." } },
          { cau: { vi: "Thẻ nào nối trang HTML với tệp .css?", en: "Which tag connects a page to a .css file?" }, chon: [{ vi: "style", en: "style" }, { vi: "link", en: "link" }, { vi: "a", en: "a" }], dung: 1, dap: { vi: "<link rel=\"stylesheet\" href=\"...\">.", en: "<link rel=\"stylesheet\" href=\"...\">." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "CSS nội tuyến có phạm vi đến đâu?", en: "How far does inline CSS reach?" }, dap: { vi: "Chỉ thẻ chứa nó.", en: "Only its own tag." } },
          { cau: { vi: "Chú thích trong CSS viết thế nào?", en: "How do you write a CSS comment?" }, dap: { vi: "/* chú thích */", en: "/* comment */" } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "SHEET", hang: [
          { dap: "SELECTOR", vt: 0, goiY: { vi: "Phần chỉ ra phần tử được định dạng.", en: "The part that picks the elements to style." } },
          { dap: "HEAD", vt: 0, goiY: { vi: "Phần tử chứa thẻ style và thẻ link.", en: "The element that holds style and link tags." } },
          { dap: "EXTERNAL", vt: 0, goiY: { vi: "CSS viết trong tệp .css riêng.", en: "CSS written in a separate .css file." } },
          { dap: "INTERNAL", vt: 3, goiY: { vi: "CSS viết trong thẻ style của trang.", en: "CSS written in the page's style tag." } },
          { dap: "STYLE", vt: 1, goiY: { vi: "Thuộc tính dùng cho CSS nội tuyến.", en: "The attribute used for inline CSS." } }
        ], loiKet: { vi: "SHEET – Cascading Style Sheets: bảng mẫu định dạng.", en: "SHEET – as in Cascading Style Sheets." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "CSS là tập hợp mẫu định dạng viết độc lập với HTML; HTML lo nội dung, CSS lo hình thức.", en: "CSS is a set of style rules apart from HTML; HTML handles content, CSS the look." },
          { vi: "bộ_chọn {thuộc_tính: giá_trị; ...}; nhiều bộ chọn cách nhau dấu phẩy.", en: "selector {property: value; ...}; several selectors use commas." },
          { vi: "CSS trong (style trong head), CSS ngoài (tệp .css + link), CSS nội tuyến (thuộc tính style).", en: "Internal (style in head), external (.css file + link), inline (style attribute)." }
        ] },
        { so: [
          { vi: "Vận dụng: nêu sự giống nhau giữa Style trong Word và CSS.", en: "Application: say how Word Styles are like CSS." },
          { vi: "Làm đề luyện tập Bài 13 trên Góc Lý Tin.", en: "Do the Lesson 13 practice test on Goc Ly Tin." },
          { vi: "Chuẩn bị Bài 14. Định dạng văn bản bằng CSS.", en: "Prepare for Lesson 14. Styling text with CSS." }
        ] }
      ],
      giang: [["Heading 1 in Word is like an h1 rule in CSS.", "Heading 1 trong Word giống mẫu h1 trong CSS."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 14. Định dạng văn bản bằng CSS.", en: "See you in Lesson 14. Styling text with CSS." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Do you want to write the same style ten times?", "Em có muốn viết cùng một kiểu mười lần không?", "No – we need a faster way (cần cách nhanh hơn)."]]}, "7": {"q": [["Which way is faster when you want to change the colour later?", "Cách nào nhanh hơn khi muốn đổi màu sau này?", "Way 2, CSS: change it in one place (sửa một chỗ)."]]}, "8": {"g": [["CSS stands for Cascading Style Sheets.", "CSS là viết tắt của Cascading Style Sheets."], ["HTML gives the content; CSS gives the look.", "HTML tạo nội dung; CSS tạo hình thức."]], "t": [["style sheet", "/staɪl ʃiːt/", "bảng định kiểu"], ["cascading", "/kæˈskeɪdɪŋ/", "xếp chồng, phân tầng"]]}, "9": {"g": [["A rule has a selector and a declaration block in curly brackets.", "Một quy tắc gồm bộ chọn và khối khai báo trong ngoặc nhọn."]], "t": [["selector", "/sɪˈlektə/", "bộ chọn"], ["declaration", "/ˌdekləˈreɪʃn/", "khai báo"], ["property", "/ˈprɒpəti/", "thuộc tính"]]}, "10": {"m": "Cho HS cố ý quên dấu ; để chương trình chỉ ra khai báo bị lỗi."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["External CSS is in a separate .css file that many pages can share.", "CSS ngoài nằm trong tệp .css riêng, nhiều trang dùng chung."]], "t": [["internal", "/ɪnˈtɜːnl/", "bên trong"], ["external", "/ɪkˈstɜːnl/", "bên ngoài"], ["inline", "/ˈɪnlaɪn/", "nội tuyến"]], "q": [["Which kind is best for a website with 50 pages?", "Loại nào tốt nhất cho website 50 trang?", "External CSS."]]}, "13": {"m": "Cho HS dự đoán số chỗ phải sửa với mỗi cách trước khi chạy chương trình."}, "14": {"t": [["consistent", "/kənˈsɪstənt/", "thống nhất"]]}, "15": {"l": [["Link your CSS file with the link tag in the head.", "Liên kết tệp CSS bằng thẻ link trong phần head."]], "m": "Kiểm tra tên tệp CSS và đường dẫn href nếu kiểu không áp dụng."}, "16": {"q": [["What is wrong with color = red;?", "color = red; sai ở đâu?", "Use a colon, not an equals sign: color: red;"]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What are the three ways to add CSS?", "Ba cách đưa CSS vào trang là gì?", "Inline, internal and external."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
