/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 7. HTML và cấu trúc trang web · Chủ đề 4 · 2 tiết (PPCT 2LT)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai07.html (theo SGK Tin học 12 KNTT); PPCT Tin học 12 của tổ
   (năng lực số 3.4.NC1a, 5.3.NC1b; AI 12.C2.1).
   Chưa đối chiếu với tệp PowerPoint Bài 7 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: ví dụ trang "Lớp 12A1" là ví dụ của trang tóm tắt, thay cho tệp ở Hình 7.1 SGK; slide AI (nhờ AI giải thích, sửa mã HTML)
   là phần mở rộng theo mã 12.C2.1; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải mã PPCT.
   Hai chương trình Python tự viết, chỉ để minh hoạ: kiểm tra thẻ đóng thiếu hoặc sai thứ tự (dùng ngăn xếp) và vẽ cây phần tử HTML
   (dùng html.parser có sẵn trong Python).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai07/. */
window.BAI_GIANG = {
  ma: "tin12-bai07",
  tieuDe: { vi: "Bài 7. HTML và cấu trúc trang web", en: "Lesson 7. HTML and the structure of a web page" },
  tomTat: "../tin-hoc/tin12-bai07.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Notepad, Notepad++ (hoặc Visual Studio Code) và trình duyệt; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A lab with Notepad, Notepad++ (or Visual Studio Code) and a browser; TV (or projector); this bilingual slideshow." },
        { vi: "Tệp mẫu lop12a1.html; phiếu từ vựng và Worksheet 7 (Phụ lục 2, 3).", en: "The sample file lop12a1.html; the vocabulary handout and Worksheet 7 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi.", en: "Informatics 12 textbook (Applied Informatics), notebook." },
        { vi: "Mở thử một trang web và nhấn Ctrl + U để xem mã nguồn.", en: "Open any web page and press Ctrl + U to see its source." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: tên thẻ HTML vốn là tiếng Anh viết tắt (head, body, title, p = paragraph, b = bold…), nên dạy được nhiều bằng tiếng Anh; dùng bảng từ (slide 4), lời giảng song ngữ, Worksheet 7. Lớp mới làm quen: Mức 2 – giảng chủ yếu bằng tiếng Việt, đọc tên thẻ bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 3: HTML tag names are English words or short forms (head, body, title, p = paragraph, b = bold…), so much can be taught in English; use the word list (slide 4), bilingual teacher talk and Worksheet 7. New classes: Level 2 – teach mainly in Vietnamese and read tag names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 7; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "markup language", am: "/ˈmɑːkʌp ˌlæŋɡwɪdʒ/", nghia: "ngôn ngữ đánh dấu", cau: "HTML is a markup language, not a programming language." },
        { tu: "tag", am: "/tæɡ/", nghia: "thẻ", cau: "A tag is written between angle brackets." },
        { tu: "element", am: "/ˈelɪmənt/", nghia: "phần tử", cau: "An element is a tag plus its content." },
        { tu: "attribute", am: "/ˈætrɪbjuːt/", nghia: "thuộc tính", cau: "The attribute charset sets the encoding." },
        { tu: "nested", am: "/ˈnestɪd/", nghia: "lồng nhau", cau: "The b element is nested inside p." },
        { tu: "root", am: "/ruːt/", nghia: "gốc", cau: "The root of the tree is html." },
        { tu: "browser", am: "/ˈbraʊzə/", nghia: "trình duyệt", cau: "The browser reads the tags and shows the page." },
        { tu: "source code", am: "/ˈsɔːs ˌkəʊd/", nghia: "mã nguồn", cau: "Press Ctrl + U to view the source code." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả cấu trúc", en: "Describing structure" }, mau: ["The head contains the title.", "The body is a child of html."] },
          { chucNang: { vi: "Giải thích chức năng thẻ", en: "Explaining what a tag does" }, mau: ["The h1 tag makes a big heading.", "The hr tag draws a line."] },
          { chucNang: { vi: "Chỉ ra lỗi", en: "Pointing out errors" }, mau: ["The closing tag is missing.", "You must close i before b."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên thẻ, thông báo của hai chương trình và khi mô tả cây phần tử.", en: "Ss use English when they read tag names, the programs' messages and when they describe the element tree." }
      },
      c4: {
        content: { vi: "HTML, thẻ (đôi, đơn, thuộc tính, lồng nhau), phần tử; cấu trúc tệp HTML và cây phần tử; soạn tệp bằng Notepad, phần mềm chuyên nghiệp, trang trực tuyến.", en: "HTML, tags (paired, single, attributes, nesting), elements; the structure of an HTML file and the element tree; editing with Notepad, professional editors and online tools." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả cấu trúc, chức năng thẻ và chỉ ra lỗi.", en: "Use the frames in b) to describe structure, explain tags and point out errors." },
        cognition: { vi: "Phân biệt thẻ và phần tử; chuyển mã HTML thành cây; tìm lỗi đóng thẻ.", en: "Tell tags from elements; turn HTML into a tree; find closing-tag errors." },
        culture: { vi: "Tim Berners-Lee và CERN; web là chuẩn mở chung của thế giới; dùng UTF-8 để hiển thị tiếng Việt.", en: "Tim Berners-Lee and CERN; the web as an open world standard; using UTF-8 for Vietnamese." }
      },
      phieu: {
        tomTat: [
          "HTML (HyperText Markup Language) is used to create web pages; HTML files end in .html or .htm and are shown by a browser.",
          "Tags are written in angle brackets: paired tags like <p>…</p>, single tags like <hr>; tags can have attributes and can be nested.",
          "An element is a tag plus the content it affects.",
          "Structure: <!DOCTYPE html>, then <html> with <head> (meta, title) and <body> (content); the element tree has one root, html."
        ],
        viDu: {
          de: "Find and fix the error: <p>Sky is <b><i>blue</b></i>.</p>",
          buoc: [
            "Step 1 – Open tags in order: p, b, i.",
            "Step 2 – The last one opened (i) must be closed first, but the code closes b first.",
            "Step 3 – Fix: <p>Sky is <b><i>blue</i></b>.</p>"
          ]
        },
        cau: [
          { loai: "chon", de: "Which part of an HTML file holds the content shown on the page?", chon: ["head", "title", "body", "meta"], dung: 2, dap: "C. Everything shown in the page area is inside body." },
          { loai: "ghep", de: "Match each tag with what it does.", cap: [["<h1>", "tiêu đề lớn"], ["<p>", "đoạn văn"], ["<hr>", "đường kẻ ngang"], ["<b>", "chữ đậm"]], dap: "1 – tiêu đề lớn; 2 – đoạn văn; 3 – đường kẻ ngang; 4 – chữ đậm." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "<P> and <p> are the same tag.", dung: true }, { en: "<hr> needs a closing tag </hr>.", dung: false }, { en: "The title appears on the browser tab.", dung: true }, { en: "An HTML tree can have two roots.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "How many elements are in: <body><h1>Hi</h1><p>A <b>B</b></p><hr></body>?", dap: "5 elements: body, h1, p, b, hr." },
          { loai: "giaiThich", de: "Explain in English why we add <meta charset=\"utf-8\">.", dap: "It tells the browser to use UTF-8, so Vietnamese letters are shown correctly." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 7; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Phân biệt được thẻ và phần tử HTML; thẻ đôi, thẻ đơn, thuộc tính.", en: "Tells tags from elements; paired tags, single tags and attributes." },
          { vi: "Viết được khung tệp HTML và vẽ được cây phần tử.", en: "Writes the HTML skeleton and draws the element tree." },
          { vi: "Soạn, lưu (.html, UTF-8) và xem được tệp HTML trên trình duyệt.", en: "Writes, saves (.html, UTF-8) and views an HTML file in a browser." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng contains, is a child of, is nested inside.", en: "Uses contains, is a child of and is nested inside correctly." },
          { vi: "Đọc đúng tên thẻ: paragraph, heading, bold, horizontal rule.", en: "Reads tag names correctly: paragraph, heading, bold, horizontal rule." }
        ],
        exit: [
          { vi: "Viết khung tệp HTML gồm head, title, body.", en: "Write an HTML skeleton with head, title and body." },
          { vi: "Nêu một điểm khác nhau giữa thẻ và phần tử.", en: "Give one difference between a tag and an element." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: trang web được tạo ra từ đâu?", en: "Warm-up: what is a web page made of?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; biết trang web là tệp văn bản có thẻ.", en: "Know the objectives; meet the key words; learn that a web page is a text file with tags." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; xem mã nguồn bằng Ctrl + U; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; viewing source with Ctrl + U; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), cho HS nhấn Ctrl + U (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), has Ss press Ctrl + U (slide 5) and explains the matching game (slide 6).", noi: [["What does the browser read to show this page?", "Trình duyệt đọc gì để hiện trang này?"]] },
          thucHien: { vi: "HS xem mã nguồn một trang, chơi ghép thẻ.", en: "Ss view a page's source and play the matching game.", noi: [["I can see many angle brackets.", "Em thấy rất nhiều dấu ngoặc nhọn."]] },
          baoCao: { vi: "Vài HS nêu nhận xét.", en: "Some Ss share what they noticed.", noi: [["The text between tags appears on the page.", "Chữ giữa các thẻ hiện lên trang."]] },
          ketLuan: { vi: "GV dẫn vào HTML.", en: "T leads in to HTML.", noi: [["Those angle brackets are HTML tags.", "Những dấu ngoặc nhọn đó là thẻ HTML."]] }
        } },
      { ten: { vi: "Trang web và HTML: thẻ, phần tử", en: "Web pages and HTML: tags and elements" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Hiểu HTML, thẻ, phần tử; kiểm tra lỗi đóng thẻ.", en: "Understand HTML, tags and elements; check closing-tag errors." },
        noiDung: { vi: "Hoạt động 1; khái niệm HTML; thẻ; phần tử; chương trình kiểm tra thẻ; Đúng/Sai.", en: "Activity 1; what HTML is; tags; elements; the tag checker; true/false." },
        sanPham: { vi: "Đáp án Hoạt động 1, câu hỏi đếm phần tử; kết quả chạy chương trình.", en: "Activity 1 answers and the element count; program results." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu tệp lop12a1.html (slide 7), giảng thẻ (slide 8), phần tử (slide 9), chạy chương trình (slide 10).", en: "T shows lop12a1.html (slide 7), explains tags (slide 8) and elements (slide 9), and runs the program (slide 10).", noi: [["Which parts appear on the page?", "Phần nào hiện lên trang?"]] },
          thucHien: { vi: "Cặp đôi tìm thẻ, đếm phần tử; HS thử mã có lỗi.", en: "Pairs find tags and count elements; Ss test code with errors.", noi: [["The closing tag is missing.", "Thiếu thẻ đóng."]] },
          baoCao: { vi: "HS trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Ss present; the class plays true/false (slide 11).", noi: [["There are ten elements.", "Có mười phần tử."]] },
          ketLuan: { vi: "GV chốt thẻ, phần tử.", en: "T sums up tags and elements.", noi: [["An element is a tag plus its content.", "Phần tử là thẻ cùng nội dung của nó."]] }
        } },
      { ten: { vi: "Cấu trúc tệp HTML, cây phần tử; phần mềm soạn thảo", en: "HTML file structure, element tree; editors" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Viết khung tệp HTML, vẽ cây; soạn, lưu, xem tệp HTML.", en: "Write the HTML skeleton and draw the tree; write, save and view an HTML file." },
        noiDung: { vi: "Khung tệp HTML; cây phần tử; chương trình vẽ cây; Notepad và phần mềm chuyên nghiệp; lỗi thường gặp; luyện tập, vận dụng.", en: "The HTML skeleton; the element tree; the tree program; Notepad and professional editors; common mistakes; practice and application." },
        sanPham: { vi: "Tệp HTML của HS; sơ đồ cây.", en: "Ss' HTML files; tree diagrams." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng khung tệp (slide 12), cây (slide 13), chạy chương trình (slide 14), làm mẫu Notepad (slide 15), giao luyện tập (slide 16).", en: "T explains the skeleton (slide 12), the tree (slide 13), runs the program (slide 14), demonstrates Notepad (slide 15) and sets practice (slide 16).", noi: [["Save as type: All Files. Encoding: UTF-8.", "Kiểu lưu: All Files. Bảng mã: UTF-8."]] },
          thucHien: { vi: "HS soạn tệp, lưu, mở trình duyệt; vẽ cây.", en: "Ss write, save and open the file in a browser; they draw the tree.", noi: [["The body is a child of html.", "body là con của html."]] },
          baoCao: { vi: "Vài HS chiếu trang và cây.", en: "Some Ss show their page and tree.", noi: [["The root of my tree is html.", "Gốc cây của em là html."]] },
          ketLuan: { vi: "GV chốt cấu trúc và cách lưu đúng.", en: "T sums up the structure and how to save correctly.", noi: [["Always check the file ends in .html.", "Luôn kiểm tra tệp có đuôi .html."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ BROWSER.", en: "A 6-box game; the BROWSER crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá BROWSER.", en: "Mystery box answers; the keyword BROWSER." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; trang Lịch sử phát triển HTML; chuẩn bị Bài 8.", en: "Key points; the History of HTML page; preparing for Lesson 8." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 8 (slide 20).", en: "T comments and asks Ss to prepare Lesson 8 (slide 20).", noi: [["Next lesson we format text with HTML.", "Bài sau ta định dạng văn bản bằng HTML."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính", en: "Topic 4. Solving problems with the help of computers" },
      tieu: { vi: "Bài 7. HTML và cấu trúc trang web", en: "Lesson 7. HTML and the structure of a web page" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Today you will make your first web page.", "Chào cả lớp. Hôm nay các em làm trang web đầu tiên."],
        ["The language of web pages is HTML.", "Ngôn ngữ của trang web là HTML."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết HTML là ngôn ngữ đánh dấu siêu văn bản dùng để tạo trang web; phân biệt thẻ HTML và phần tử HTML.", en: "Know that HTML is the HyperText Markup Language for making web pages; tell HTML tags from HTML elements." },
          { vi: "Biết cấu trúc cơ bản của tệp HTML và mô tả cấu trúc đó dưới dạng cây.", en: "Know the basic structure of an HTML file and describe it as a tree." },
          { vi: "Soạn được tệp HTML đơn giản bằng Notepad hoặc phần mềm chuyên nghiệp, lưu và xem trên trình duyệt.", en: "Write a simple HTML file in Notepad or a professional editor, save it and view it in a browser." }
        ] }
      ],
      giang: [["By the end, you will open your own page in a browser.", "Cuối bài, các em mở được trang của mình trên trình duyệt."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "3.4.NC1a · 5.3.NC1b", { vi: "Viết mã HTML để tạo nội dung số; dùng công cụ số (trình soạn thảo, trình duyệt) để tạo trang web.", en: "Write HTML code to create digital content; use digital tools (editors, browsers) to make a web page." }],
            [{ vi: "AI", en: "AI" }, "12.C2.1", { vi: "Nhờ AI giải thích hoặc chỉ lỗi trong đoạn mã HTML, rồi tự kiểm tra lại trên trình duyệt.", en: "Ask AI to explain or find errors in HTML code, then check it yourself in the browser." }]
          ] } }
      ],
      giang: [["AI can write HTML quickly, but you must understand it to check it.", "AI viết HTML rất nhanh, nhưng em phải hiểu mới kiểm tra được."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["markup language", "/ˈmɑːkʌp ˌlæŋɡwɪdʒ/", "ngôn ngữ đánh dấu"],
            ["tag", "/tæɡ/", "thẻ"],
            ["element", "/ˈelɪmənt/", "phần tử"],
            ["attribute", "/ˈætrɪbjuːt/", "thuộc tính"],
            ["nested", "/ˈnestɪd/", "lồng nhau"],
            ["root", "/ruːt/", "gốc"],
            ["browser", "/ˈbraʊzə/", "trình duyệt"],
            ["source code", "/ˈsɔːs ˌkəʊd/", "mã nguồn"]
          ] } }
      ],
      tu: [["attribute", "/ˈætrɪbjuːt/", "thuộc tính"], ["element", "/ˈelɪmənt/", "phần tử"]],
      giang: [["Attribute as a noun: stress on the first syllable, AT-tri-bute.", "Attribute (danh từ): nhấn âm tiết đầu."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trang web được tạo ra từ đâu?", en: "What is a web page made of?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Hằng ngày em xem rất nhiều trang web. Trình duyệt **đọc** cái gì để hiện tiêu đề, đoạn văn, hình ảnh đúng vị trí, đúng kiểu chữ?", en: "You see many web pages every day. What does the browser **read** to show headings, paragraphs and pictures in the right place and style?" } },
          { p: { vi: "Thử ngay: mở một trang web, nhấn **Ctrl + U** (View page source).", en: "Try it: open a web page and press **Ctrl + U** (View page source)." } }],
          [{ hoi: { cau: { vi: "Mỗi trang web thực chất là gì?", en: "What is each web page really?" }, chon: [{ vi: "Một bức ảnh chụp màn hình", en: "A screenshot" }, { vi: "Một tệp văn bản viết bằng HTML", en: "A text file written in HTML" }, { vi: "Một tệp chương trình .exe", en: "An .exe program file" }], dung: 1, giai: { vi: "Nội dung được đánh dấu bằng thẻ; trình duyệt đọc thẻ để hiển thị. Trang hiện đại dùng thêm CSS, JavaScript.", en: "Content is marked up with tags; the browser reads the tags to display it. Modern pages also use CSS and JavaScript." } } }]
        ] }
      ],
      giang: [["Look at the source. What do you see between the angle brackets?", "Nhìn mã nguồn. Em thấy gì giữa các dấu ngoặc nhọn?"]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["tag", "thẻ"],
          ["element", "phần tử"],
          ["attribute", "thuộc tính"],
          ["nested", "lồng nhau"],
          ["browser", "trình duyệt"],
          ["source code", "mã nguồn"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Trang web và HTML", en: "Period 1 · 1. Web pages and HTML" },
      tieu: { vi: "Hoạt động 1. Quan sát tệp nguồn lop12a1.html", en: "Activity 1. Look at the source file lop12a1.html" },
      khoi: [
        { cot: [
          [{ ma: "<!DOCTYPE html>\n<html>\n<head>\n  <meta charset=\"utf-8\">\n  <title>Trang của em</title>\n</head>\n<body>\n  <h1>Lớp 12A1</h1>\n  <p>Chào mừng các bạn đến với trang web của lớp.</p>\n  <hr>\n  <p>Năm học này lớp có <b>40</b> học sinh.</p>\n</body>\n</html>" },
          { p: { vi: "Tìm các cặp dấu < >. Phần nào hiện lên trang, phần nào không?", en: "Find the pairs of < >. Which parts appear on the page, and which do not?" } }],
          [{ hinh: "tin12-bai07/tin12-h07-3.svg", alt: "Trang lop12a1.html hiển thị trên trình duyệt", chu: { vi: "Hình 7.3. Trang lop12a1.html trên trình duyệt (mô phỏng)", en: "Figure 7.3. lop12a1.html in a browser (simulated)" } },
          { p: { vi: "**HTML** (HyperText Markup Language) là ngôn ngữ đánh dấu siêu văn bản dùng để tạo trang web; tệp có đuôi .html hoặc .htm, hiển thị bằng trình duyệt.", en: "**HTML** (HyperText Markup Language) is the language for making web pages; files end in .html or .htm and are shown by a browser." } }]
        ] }
      ],
      giang: [["Tags do not appear. They tell the browser how to show the text between them.", "Thẻ không hiện ra. Chúng cho trình duyệt biết cách hiện phần chữ ở giữa."]],
      hoiGV: [["Where does Trang của em appear?", "Dòng Trang của em hiện ở đâu?", "Trên thẻ trang (tab) của trình duyệt, vì nằm trong title."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1a. Thẻ HTML", en: "Period 1 · 1a. HTML tags" },
      tieu: { vi: "Thẻ đánh dấu HTML (tag)", en: "HTML tags" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Thẻ viết trong cặp < >, ví dụ `<p>`. Không phân biệt hoa, thường, nhưng nên viết chữ thường.", en: "Tags are written in < >, e.g. `<p>`. Case does not matter, but use lower case." },
            { vi: "**Thẻ đôi:** thẻ bắt đầu và thẻ kết thúc có dấu /: `<p> … </p>`.", en: "**Paired tags:** an opening tag and a closing tag with /: `<p> … </p>`." },
            { vi: "**Thẻ đơn:** chỉ có thẻ bắt đầu: `<hr>`, `<br>`, `<img>`, `<meta>`.", en: "**Single tags:** only an opening tag: `<hr>`, `<br>`, `<img>`, `<meta>`." },
            { vi: "**Thuộc tính** đặt trong thẻ bắt đầu, sau tên thẻ: `<meta charset=\"utf-8\">`.", en: "**Attributes** go in the opening tag after the name: `<meta charset=\"utf-8\">`." },
            { vi: "Thẻ **lồng nhau:** thẻ mở sau phải đóng trước.", en: "Tags can be **nested**: the last one opened is closed first." }
          ] }],
          [{ bang: {
            dau: [{ vi: "Thẻ", en: "Tag" }, { vi: "Tên đầy đủ", en: "Full name" }, { vi: "Tác dụng", en: "Effect" }],
            hang: [
              ["h1", "heading 1", { vi: "tiêu đề lớn nhất", en: "the biggest heading" }],
              ["p", "paragraph", { vi: "đoạn văn", en: "a paragraph" }],
              ["b", "bold", { vi: "chữ đậm", en: "bold text" }],
              ["hr", "horizontal rule", { vi: "đường kẻ ngang", en: "a horizontal line" }],
              ["br", "line break", { vi: "xuống dòng", en: "a new line" }]
            ] } }]
        ] }
      ],
      giang: [["p stands for paragraph. b stands for bold.", "p là viết tắt của paragraph. b là viết tắt của bold."]],
      lenh: [["Say the full name of each tag.", "Đọc tên đầy đủ của từng thẻ."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1b. Phần tử HTML", en: "Period 1 · 1b. HTML elements" },
      tieu: { vi: "Phần tử HTML (element) = thẻ + nội dung", en: "HTML element = tag + content" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Thẻ đôi: `<tên thẻ>Nội dung</tên thẻ>`, ví dụ `<h1>Trang web và HTML</h1>`.", en: "Paired tag: `<name>Content</name>`, e.g. `<h1>Web pages and HTML</h1>`." },
            { vi: "Thẻ đơn: chỉ gồm thẻ, ví dụ `<hr>`.", en: "Single tag: only the tag, e.g. `<hr>`." },
            { vi: "Lồng nhau: phần tử cha chứa phần tử con, ví dụ `<head><title>…</title></head>`.", en: "Nested: a parent element contains a child, e.g. `<head><title>…</title></head>`." }
          ] },
          { hinh: "tin12-bai07/tin12-h07-1.svg", alt: "Cấu tạo của một phần tử HTML", chu: { vi: "Hình 7.1. Cấu tạo của một phần tử HTML", en: "Figure 7.1. Parts of an HTML element" } }],
          [{ hoi: { cau: { vi: "Tệp lop12a1.html có bao nhiêu phần tử HTML?", en: "How many HTML elements are in lop12a1.html?" }, chon: [{ vi: "8", en: "8" }, { vi: "10", en: "10" }, { vi: "11", en: "11" }], dung: 1, giai: { vi: "html, head, meta, title, body, h1, p, hr, p, b. DOCTYPE chỉ là khai báo, không phải phần tử.", en: "html, head, meta, title, body, h1, p, hr, p, b. DOCTYPE is a declaration, not an element." } } },
          { p: { vi: "**Thẻ** là từ khoá viết trong < >; **phần tử** gồm thẻ và nội dung chịu tác động, là đơn vị tạo nên trang.", en: "A **tag** is a keyword in < >; an **element** is the tag plus its content, the building block of a page." } }]
        ] }
      ],
      giang: [["A paired element is counted once, with its opening and closing tags.", "Phần tử thẻ đôi được đếm một lần, gồm cả thẻ mở và thẻ đóng."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Kiểm tra thẻ đóng (Python)", en: "Closing tag checker (Python)" },
      khoi: [
        { p: { vi: "Chương trình dùng **ngăn xếp** (stack): gặp thẻ mở thì đặt lên đỉnh, gặp thẻ đóng thì phải trùng thẻ ở đỉnh. Gõ một dòng HTML để kiểm tra.", en: "The program uses a **stack**: an opening tag goes on top, and a closing tag must match the top. Type one line of HTML to check." } },
        { py: "# HTML tag checker: finds missing or wrongly ordered closing tags\nimport re\n\ncode = input(\"HTML code: \")\nsingle = {\"hr\", \"br\", \"img\", \"meta\", \"input\", \"link\"}\nstack = []\nelements = 0\nerrors = 0\nfor m in re.finditer(r\"<\\s*(/?)\\s*([a-zA-Z][a-zA-Z0-9]*)[^>]*>\", code):\n    closing, name = m.group(1) == \"/\", m.group(2).lower()\n    if name in single and not closing:\n        elements += 1\n        print(\"<\" + name + \"> single tag - no closing tag needed\")\n    elif not closing:\n        stack.append(name)\n        elements += 1\n        where = \"   inside: \" + \" > \".join(stack[:-1]) if len(stack) > 1 else \"\"\n        print(\"open  <\" + name + \">\" + where)\n    elif stack and stack[-1] == name:\n        stack.pop()\n        print(\"close </\" + name + \">  OK\")\n    elif name in stack:\n        print(\"close </\" + name + \">  ERROR: close </\" + stack[-1] + \"> first\")\n        errors += 1\n        stack.remove(name)\n    else:\n        print(\"close </\" + name + \">  ERROR: <\" + name + \"> was never opened\")\n        errors += 1\nfor name in reversed(stack):\n    print(\"ERROR: <\" + name + \"> is never closed\")\n    errors += 1\nprint(\"Elements:\", elements, \"| Errors:\", errors)", vao: "<p>Sky is <b><i>blue</b></i>.</p><hr>" },
        { p: { vi: "Thử thêm: `<h1>Title<h1><p>Hello` (quên dấu / và thẻ đóng). Sửa lại cho 0 lỗi.", en: "Also try: `<h1>Title<h1><p>Hello` (missing / and closing tag). Fix it to get 0 errors." } }
      ],
      giang: [["Last opened, first closed, like a stack of plates.", "Mở sau đóng trước, như chồng đĩa."]],
      lenh: [["Fix the code until the program says Errors: 0.", "Sửa mã đến khi chương trình báo Errors: 0."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "<P> và <p> là cùng một thẻ.", en: "<P> and <p> are the same tag.", dung: true },
          { vi: "Thẻ <hr> cần thẻ kết thúc </hr>.", en: "The <hr> tag needs a closing tag </hr>.", dung: false, giai: { vi: "<hr> là thẻ đơn.", en: "<hr> is a single tag." } },
          { vi: "Phần tử gồm thẻ và nội dung chịu tác động của thẻ.", en: "An element is a tag plus the content it affects.", dung: true },
          { vi: "<b><i>chữ</b></i> là cách lồng thẻ đúng.", en: "<b><i>text</b></i> is correct nesting.", dung: false, giai: { vi: "Phải đóng i trước: <b><i>chữ</i></b>.", en: "Close i first: <b><i>text</i></b>." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Cấu trúc tệp HTML", en: "Period 2 · 2. HTML file structure" },
      tieu: { vi: "Khung chung của mọi tệp HTML", en: "The skeleton of every HTML file" },
      khoi: [
        { cot: [
          [{ ma: "<!DOCTYPE html>\n<html>\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Page name</title>\n  </head>\n  <body>\n    Content shown on the page\n  </body>\n</html>" }],
          [{ bang: {
            dau: [{ vi: "Thành phần", en: "Part" }, { vi: "Ý nghĩa", en: "Meaning" }],
            hang: [
              ["<!DOCTYPE html>", { vi: "Khai báo tài liệu HTML5, đặt ở dòng đầu", en: "Declares an HTML5 document, on the first line" }],
              ["<html>", { vi: "Phần tử gốc, chứa toàn bộ trang", en: "The root element; holds the whole page" }],
              ["<head>", { vi: "Thông tin về trang, không hiện trong vùng nội dung", en: "Information about the page, not shown in the content area" }],
              ["<meta charset=\"utf-8\">", { vi: "Bảng mã UTF-8 để hiện đúng tiếng Việt", en: "UTF-8 encoding to show Vietnamese correctly" }],
              ["<title>", { vi: "Tên trang, hiện trên thẻ (tab) trình duyệt", en: "Page name on the browser tab" }],
              ["<body>", { vi: "Mọi nội dung hiển thị trên trang", en: "All content shown on the page" }]
            ] } }]
        ] }
      ],
      giang: [["Head is information about the page. Body is what people see.", "head là thông tin về trang. body là thứ mọi người nhìn thấy."]],
      hoiGV: [["What happens if we forget the meta charset line?", "Điều gì xảy ra nếu quên dòng meta charset?", "Chữ tiếng Việt có thể bị lỗi thành kí tự lạ."]]
    },
    /* 13 */ { phut: 7,
      hd: { vi: "Tiết 2 · 2. Cây phần tử HTML", en: "Period 2 · 2. The HTML element tree" },
      tieu: { vi: "Các phần tử lồng nhau tạo thành cây", en: "Nested elements form a tree" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Gốc cây là `<html>`; phần tử chứa phần tử khác là **cha**, phần tử nằm trực tiếp bên trong là **con**.", en: "The root is `<html>`; an element containing another is the **parent**, the one directly inside is the **child**." },
            { vi: "Trình duyệt cũng lưu trang web dưới dạng cây như vậy.", en: "The browser also stores the page as a tree like this." },
            { vi: "Cây HTML chỉ có **một** phần tử gốc.", en: "An HTML tree has only **one** root." }
          ] },
          { p: { vi: "Vẽ cây của: `<p>Trời <b>xanh</b>, mây <i>trắng</i>, nắng <u>vàng</u>.</p>`", en: "Draw the tree of: `<p>Sky <b>blue</b>, clouds <i>white</i>, sun <u>gold</u>.</p>`" } },
          { kq: "      p\n   /  |  \\\n  b   i   u" }],
          [{ hinh: "tin12-bai07/tin12-h07-2.svg", alt: "Cây các phần tử HTML của tệp lop12a1.html", chu: { vi: "Hình 7.2. Cây các phần tử HTML của tệp lop12a1.html", en: "Figure 7.2. The element tree of lop12a1.html" } }]
        ] }
      ],
      giang: [["b, i and u are siblings: three children of p.", "b, i, u ngang hàng nhau: ba con của p."]],
      lenh: [["Draw the tree for <p><b><i><u>text</u></i></b></p>.", "Vẽ cây cho <p><b><i><u>chữ</u></i></b></p>."]]
    },
    /* 14 */ { them: true, phut: 6,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Vẽ cây phần tử HTML (Python)", en: "Drawing the HTML element tree (Python)" },
      khoi: [
        { p: { vi: "Chương trình dùng thư viện html.parser có sẵn, thụt lề mỗi lần vào sâu một mức. Dán mã HTML viết trên một dòng.", en: "The program uses the built-in html.parser and indents one level for each child. Paste HTML written on one line." } },
        { py: "# Draw the tree of HTML elements\nfrom html.parser import HTMLParser\n\nsingle = {\"hr\", \"br\", \"img\", \"meta\", \"input\", \"link\"}\n\nclass TreePrinter(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.depth = 0\n        self.count = 0\n    def handle_starttag(self, tag, attrs):\n        self.count += 1\n        print(\"    \" * self.depth + \"+-- \" + tag)\n        if tag not in single:\n            self.depth += 1\n    def handle_endtag(self, tag):\n        if tag not in single and self.depth > 0:\n            self.depth -= 1\n\ncode = input(\"HTML code: \")\np = TreePrinter()\np.feed(code)\nprint(p.count, \"elements; the root is the first one\")", vao: "<html><head><meta charset=\"utf-8\"><title>My page</title></head><body><h1>Class 12A1</h1><p>We have <b>40</b> students.</p><hr></body></html>" },
        { hoi: { cau: { vi: "Trong cây trên, h1 là con của phần tử nào?", en: "In the tree above, h1 is a child of which element?" }, chon: [{ vi: "html", en: "html" }, { vi: "head", en: "head" }, { vi: "body", en: "body" }], dung: 2, giai: { vi: "h1 nằm trực tiếp trong body.", en: "h1 is directly inside body." } } }
      ],
      giang: [["Compare the program's tree with the one you drew.", "So cây của chương trình với cây em vẽ."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 3. Phần mềm soạn thảo HTML", en: "Period 2 · 3. HTML editors" },
      tieu: { vi: "Soạn, lưu và xem tệp HTML", en: "Writing, saving and viewing an HTML file" },
      khoi: [
        { cot: [
          [{ p: { vi: "**a) Notepad** (có sẵn trong Windows)", en: "**a) Notepad** (built into Windows)" } },
          { so: [
            { vi: "Mở Notepad, gõ nội dung tệp HTML.", en: "Open Notepad and type the HTML." },
            { vi: "File → Save As: Save as type **All Files (*.*)**, tên tệp có đuôi **.html** (ví dụ lop12a1.html), Encoding **UTF-8** → Save.", en: "File → Save As: Save as type **All Files (*.*)**, a name ending in **.html** (e.g. lop12a1.html), Encoding **UTF-8** → Save." },
            { vi: "Nháy đúp tệp để mở bằng trình duyệt; sửa, lưu, nhấn **F5** để xem thay đổi.", en: "Double-click the file to open it in a browser; edit, save and press **F5** to see changes." }
          ] }],
          [{ p: { vi: "**b) Phần mềm chuyên nghiệp nguồn mở:** Notepad++, Sublime Text, Visual Studio Code: tô màu thẻ, đánh số dòng, gợi ý và tự đóng thẻ.", en: "**b) Open-source professional editors:** Notepad++, Sublime Text, Visual Studio Code: colour tags, number lines, suggest and auto-close tags." } },
          { p: { vi: "**c) Trang trực tuyến:** W3Schools Tryit Editor, CodePen, JSFiddle, JS Bin: gõ mã một bên, xem kết quả bên cạnh; cần Internet.", en: "**c) Online editors:** W3Schools Tryit Editor, CodePen, JSFiddle, JS Bin: type code on one side, see the result beside it; needs the Internet." } },
          { hoi: { cau: { vi: "Đâu là trình duyệt web?", en: "Which one is a web browser?" }, chon: [{ vi: "Notepad++", en: "Notepad++" }, { vi: "Sublime Text", en: "Sublime Text" }, { vi: "Cốc Cốc", en: "Coc Coc" }], dung: 2, giai: { vi: "Cốc Cốc, Chrome, Firefox, Edge, Opera là trình duyệt; Notepad, Notepad++, Sublime Text là phần mềm soạn thảo.", en: "Coc Coc, Chrome, Firefox, Edge and Opera are browsers; Notepad, Notepad++ and Sublime Text are editors." } } }]
        ] }
      ],
      giang: [["Save as type: All Files. Otherwise you get page.html.txt.", "Kiểu lưu: All Files. Nếu không sẽ thành page.html.txt."]],
      lenh: [["Type lop12a1.html in Notepad, save it and open it in the browser.", "Gõ lop12a1.html trong Notepad, lưu lại và mở bằng trình duyệt."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Lỗi thường gặp – Luyện tập", en: "Period 2 · Common mistakes and practice" },
      tieu: { vi: "Lỗi thường gặp và luyện tập", en: "Common mistakes and practice" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Quên dấu /: `<h1>Tiêu đề<h1>`, phần sau cũng thành chữ to.", en: "Missing /: `<h1>Title<h1>` makes the rest big too." },
            { vi: "Đóng sai thứ tự: `<b><i>chữ</b></i>`.", en: "Wrong order: `<b><i>text</b></i>`." },
            { vi: "Thiếu meta charset hoặc không lưu UTF-8: tiếng Việt thành kí tự lạ.", en: "No meta charset or not saved as UTF-8: Vietnamese becomes strange symbols." },
            { vi: "Đặt nội dung vào head: không hiện đúng chỗ.", en: "Content in head: it does not appear in the right place." },
            { vi: "Lưu thành trang.html.txt: trình duyệt không mở như trang web.", en: "Saved as page.html.txt: the browser does not open it as a web page." }
          ] }],
          [{ p: { vi: "**Luyện tập:**", en: "**Practice:**" } },
          { so: [
            { vi: "Tìm ví dụ phần tử không thể lồng (head và body; p không chứa p; thẻ đơn không có con).", en: "Find elements that cannot be nested (head and body; p cannot hold p; single tags have no children)." },
            { vi: "Soạn tệp HTML cho bài ca dao Trong đầm gì đẹp bằng sen (dùng h3, p, br) và vẽ cây.", en: "Write an HTML file for the folk poem about the lotus (use h3, p, br) and draw its tree." }
          ] }]
        ] }
      ],
      giang: [["Check your file against this list before asking for help.", "So tệp của em với danh sách này trước khi nhờ giúp."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "HTML là viết tắt của gì?", en: "What does HTML stand for?" }, dap: { vi: "HyperText Markup Language – ngôn ngữ đánh dấu siêu văn bản.", en: "HyperText Markup Language." } },
          { cau: { vi: "Kể hai thẻ đơn.", en: "Name two single tags." }, dap: { vi: "<hr>, <br>, <img>, <meta>.", en: "<hr>, <br>, <img>, <meta>." } },
          { cau: { vi: "Nội dung hiện trên trang nằm trong phần tử nào?", en: "Which element holds the content shown on the page?" }, chon: [{ vi: "head", en: "head" }, { vi: "body", en: "body" }, { vi: "title", en: "title" }], dung: 1, dap: { vi: "body.", en: "body." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Lưu tệp HTML bằng Notepad cần chọn gì?", en: "What must you choose when saving HTML in Notepad?" }, dap: { vi: "All Files, đuôi .html, Encoding UTF-8.", en: "All Files, a .html name, UTF-8 encoding." } },
          { cau: { vi: "Phần tử gốc của cây HTML là gì?", en: "What is the root element of the HTML tree?" }, dap: { vi: "html.", en: "html." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "BROWSER", hang: [
          { dap: "BODY", vt: 0, goiY: { vi: "Phần thân chứa nội dung hiển thị.", en: "The part with the visible content." } },
          { dap: "ROOT", vt: 0, goiY: { vi: "Gốc của cây HTML.", en: "The top of the HTML tree." } },
          { dap: "TOOL", vt: 1, goiY: { vi: "Công cụ, ví dụ Notepad++ là một … soạn thảo.", en: "Notepad++ is an editing …" } },
          { dap: "WEB", vt: 0, goiY: { vi: "Trang … được viết bằng HTML.", en: "A … page is written in HTML." } },
          { dap: "SINGLE", vt: 0, goiY: { vi: "Thẻ … như <hr>, chỉ có thẻ bắt đầu.", en: "A … tag like <hr> has no closing tag." } },
          { dap: "ELEMENT", vt: 0, goiY: { vi: "Phần tử = thẻ + nội dung.", en: "A tag plus its content." } },
          { dap: "PARSER", vt: 5, goiY: { vi: "Bộ phân tích mã HTML, có trong chương trình vẽ cây.", en: "The html.… used in the tree program." } }
        ], loiKet: { vi: "BROWSER – trình duyệt đọc thẻ HTML và hiển thị trang web.", en: "BROWSER – it reads HTML tags and shows the web page." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "HTML là ngôn ngữ đánh dấu siêu văn bản để tạo trang web; tệp .html hoặc .htm, hiển thị bằng trình duyệt.", en: "HTML is the markup language for web pages; .html or .htm files are shown by a browser." },
          { vi: "Thẻ trong < >: thẻ đôi, thẻ đơn, thuộc tính, lồng nhau. Phần tử = thẻ + nội dung.", en: "Tags in < >: paired, single, attributes, nesting. Element = tag + content." },
          { vi: "Cấu trúc: DOCTYPE, html gồm head (meta, title) và body; cây HTML có một gốc là html.", en: "Structure: DOCTYPE, html with head (meta, title) and body; the tree has one root, html." }
        ] },
        { so: [
          { vi: "Soạn trang Lịch sử phát triển HTML: một tiêu đề, vài đoạn văn, một ảnh `<img src=\"tên tệp\" alt=\"…\">`.", en: "Make a History of HTML page: a heading, some paragraphs and a picture `<img src=\"file name\" alt=\"…\">`." },
          { vi: "Làm đề luyện tập Bài 7 trên Góc Lý Tin.", en: "Do the Lesson 7 practice test on Goc Ly Tin." },
          { vi: "Chuẩn bị Bài 8. Định dạng văn bản.", en: "Prepare for Lesson 8. Formatting text." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 8. Định dạng văn bản.", en: "See you in Lesson 8. Formatting text." } }],
      giang: [["Thank you, everyone. Happy coding!", "Cảm ơn cả lớp. Chúc các em viết mã vui!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What does the browser actually read to show a web page?", "Trình duyệt thật ra đọc gì để hiện trang web?", "An HTML file (tệp HTML)."]], "l": [["Press Ctrl + U to see the source of this page.", "Bấm Ctrl + U để xem mã nguồn trang này."]], "m": "Mở trang web trường, bấm Ctrl+U để HS thấy trang nào cũng là văn bản HTML."}, "7": {"l": [["Find the title of the page in the code.", "Tìm tiêu đề trang trong đoạn mã."]], "t": [["source file", "/sɔːs faɪl/", "tệp nguồn"]]}, "8": {"g": [["Tags are written in angle brackets, like p in brackets.", "Thẻ được viết trong cặp dấu nhọn, như <p>."]], "t": [["tag", "/tæɡ/", "thẻ"], ["angle bracket", "/ˈæŋɡl ˈbrækɪt/", "dấu ngoặc nhọn"]], "q": [["Does HTML care about upper or lower case in tags?", "HTML có phân biệt chữ hoa, thường trong thẻ không?", "No, but we usually write lower case (không, nhưng nên viết chữ thường)."]]}, "9": {"g": [["An element is an opening tag, the content and a closing tag.", "Phần tử gồm thẻ mở, nội dung và thẻ đóng."], ["Some tags, like br, have no closing tag.", "Một số thẻ như <br> không có thẻ đóng."]], "t": [["element", "/ˈelɪmənt/", "phần tử"], ["empty tag", "/ˈempti tæɡ/", "thẻ rỗng"]]}, "10": {"q": [["What does the program report if you forget a closing tag?", "Chương trình báo gì nếu em quên thẻ đóng?", "The tag that is not closed (thẻ chưa được đóng)."]], "t": [["stack", "/stæk/", "ngăn xếp"]], "m": "Ví dụ dễ hiểu: chồng đĩa, đĩa đặt sau lấy ra trước."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["The head holds information about the page; the body holds what we see.", "Phần head chứa thông tin về trang; phần body chứa nội dung ta thấy."]], "t": [["head", "/hed/", "phần đầu"], ["body", "/ˈbɒdi/", "phần thân"]], "m": "Cho HS chép khung HTML vào vở, đây là mẫu dùng mọi bài sau."}, "13": {"q": [["Which element is the root of the tree?", "Phần tử nào là gốc của cây?", "html"]], "t": [["nested", "/ˈnestɪd/", "lồng nhau"], ["parent", "/ˈpeərənt/", "cha"], ["child", "/tʃaɪld/", "con"]]}, "14": {"m": "Cho HS sửa đoạn mã thêm một thẻ p và xem cây thay đổi."}, "15": {"l": [["Save the file as lop12a1.html and open it with your browser.", "Lưu tệp tên lop12a1.html và mở bằng trình duyệt."]], "m": "Nhắc HS chọn Save as type: All files và mã hoá UTF-8 để không lỗi tiếng Việt."}, "16": {"q": [["Why does the whole page become big after one heading?", "Vì sao cả trang thành chữ to sau một tiêu đề?", "The closing tag is missing its slash (thẻ đóng thiếu dấu /)."]], "m": "Để HS tự tìm lỗi trong đoạn mã sai trước khi GV chỉ ra."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What are the two main parts inside the html element?", "Hai phần chính trong phần tử html là gì?", "head and body"]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
