/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 18. Thực hành tổng hợp thiết kế trang web · Chủ đề 4 · 2 tiết (thực hành dự án website câu lạc bộ)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai18.html (soạn theo gợi ý SGK Tin học 12 KNTT; tên tệp, nội dung và mã mẫu do trang soạn).
   Chưa đối chiếu với tệp PowerPoint Bài 18 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) và mã AI 12.C2.1 là tôi lấy theo các bài HTML trước;
   slide AI là phần mở rộng; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải; display: flex và @media là phần trang tóm tắt bổ sung (SGK chưa học kĩ).
   Hai chương trình Python tự viết, chỉ để minh hoạ: tính số khối flex vừa một hàng; kiểm tra liên kết hỏng, trang mồ côi, trang không có đường về trang chủ.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai18/. */
window.BAI_GIANG = {
  ma: "tin12-bai18",
  tieuDe: { vi: "Bài 18. Thực hành tổng hợp thiết kế trang web", en: "Lesson 18. Web design practice" },
  tomTat: "../tin-hoc/tin12-bai18.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 lập kế hoạch và viết CSS, tiết 2 làm các trang và kiểm tra (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Notepad++ (hoặc Visual Studio Code) và trình duyệt; vài ảnh banner.jpg, the_thao.jpg, nghe_thuat.jpg; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A lab with Notepad++ (or Visual Studio Code) and a browser; some photos banner.jpg, the_thao.jpg and nghe_thuat.jpg; TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 18 (Phụ lục 2, 3); phiếu phân công nhóm.", en: "The vocabulary handout and Worksheet 18 (Appendices 2 and 3); a group task sheet." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi; thông tin thật về các câu lạc bộ của trường.", en: "Informatics 12 textbook (Applied Informatics), notebook; real information about the school clubs." },
        { vi: "Ôn HTML (Bài 7–12) và CSS (Bài 13–17).", en: "Revise HTML (Lessons 7–12) and CSS (Lessons 13–17)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: banner, footer, layout, flex, row, link là tiếng Anh; HS mô tả cấu trúc website bằng câu ngắn; bảng từ (slide 4), Worksheet 18. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên vùng và tệp bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 3: banner, footer, layout, flex, row and link are English; Ss describe the site structure in short sentences; word list (slide 4), Worksheet 18. New classes: Level 2 – teach in Vietnamese and read area and file names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 18; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "layout", am: "/ˈleɪaʊt/", nghia: "bố cục", cau: "Every page has the same layout." },
        { tu: "banner", am: "/ˈbænə/", nghia: "phần đầu trang (băng rôn)", cau: "The banner shows the site name." },
        { tu: "footer", am: "/ˈfʊtə/", nghia: "chân trang", cau: "The footer has links to every page." },
        { tu: "consistent", am: "/kənˈsɪstənt/", nghia: "thống nhất", cau: "One style sheet keeps the pages consistent." },
        { tu: "row", am: "/rəʊ/", nghia: "hàng", cau: "The row has three blocks." },
        { tu: "wrap", am: "/ræp/", nghia: "xuống hàng", cau: "The blocks wrap onto a new row." },
        { tu: "broken link", am: "/ˈbrəʊkən lɪŋk/", nghia: "liên kết hỏng", cau: "A wrong file name makes a broken link." },
        { tu: "duplicate", am: "/ˈdjuːplɪkeɪt/", nghia: "nhân bản", cau: "Duplicate index.html to make a new page." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả cấu trúc website", en: "Describing a site structure" }, mau: ["The home page links to two club pages.", "Every page links back to the home page."] },
          { chucNang: { vi: "Mô tả bố cục", en: "Describing a layout" }, mau: ["Each page has a banner, a content area and a footer.", "The row is split into three equal blocks."] },
          { chucNang: { vi: "Báo lỗi và cách sửa", en: "Reporting a bug and a fix" }, mau: ["The link is broken because the file name has a capital letter.", "We added the link line, so the page has styles now."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi thảo luận nhóm, đặt tên tệp, tên lớp CSS và khi trình bày sản phẩm.", en: "Ss use English when they discuss in groups, name files and CSS classes and present their products." }
      },
      c4: {
        content: { vi: "Website nhiều trang dùng chung một tệp CSS; bố cục banner – nội dung – chân trang; display: flex, flex-wrap, flex-basis; @media; kiểm tra liên kết.", en: "A multi-page site sharing one CSS file; the banner – content – footer layout; display: flex, flex-wrap and flex-basis; @media; checking links." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả cấu trúc, bố cục và báo lỗi.", en: "Use the frames in b) to describe the structure and layout and report bugs." },
        cognition: { vi: "Lập kế hoạch dự án; tính tỉ lệ cột; tìm và sửa lỗi.", en: "Plan a project; work out column widths; find and fix bugs." },
        culture: { vi: "Giới thiệu câu lạc bộ ngoại khoá của trường; làm việc nhóm, tôn trọng bản quyền ảnh.", en: "Introducing the school's clubs; teamwork and respecting photo copyright." }
      },
      phieu: {
        tomTat: [
          "A multi-page site links every page to one style.css with <link rel=\"stylesheet\" href=\"style.css\"> in <head>.",
          "Each page has a banner, a content area and a footer; duplicate a page and change only the content.",
          "display: flex puts child blocks in a row; flex: 0 0 33.33% makes three columns; the total must not go over 100%.",
          "Use relative paths with / and no spaces or capital letters in file names."
        ],
        viDu: {
          de: "Four equal blocks, each with a 1% margin on both sides: what flex-basis?",
          buoc: [
            "Step 1 – Each block may take 100% / 4 = 25%.",
            "Step 2 – Take away the margins: 25% - 2 x 1% = 23%.",
            "Step 3 – Write flex: 0 0 23%; the total is 4 x 25% = 100%."
          ]
        },
        cau: [
          { loai: "chon", de: "Where does the <link> line for style.css go?", chon: ["In <head>", "In the footer", "At the end of <body>", "In style.css"], dung: 0, dap: "A. In <head>." },
          { loai: "ghep", de: "Match each CSS rule with what it does.", cap: [["display: flex", "puts child blocks in a row"], ["flex-wrap: wrap", "moves blocks to a new row"], ["box-sizing: border-box", "counts padding inside the width"], ["@media (max-width: 600px)", "rules for narrow screens"]], dap: "1 – a; 2 – b; 3 – c; 4 – d." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Changing one colour in style.css changes every page.", dung: true }, { en: "The_Thao.html and the_thao.html are the same file on a web server.", dung: false }, { en: "url(anh\\banner.jpg) is right on the web.", dung: false }, { en: "Put the @media block at the end of the CSS file.", dung: true }], dap: "T – F – F – T." },
          { loai: "tinh", de: "Three blocks of 31% each, margin 1% on both sides: what is the total width?", dap: "3 x (31% + 2%) = 99%, so they fit in one row." },
          { loai: "giaiThich", de: "Explain in English why .block_3:hover h3 beats .block_3 h3.", dap: ".block_3:hover h3 weighs 21 and .block_3 h3 weighs 11, so the hover rule wins." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 18; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Làm được website nhiều trang có bố cục thống nhất.", en: "Builds a multi-page site with a consistent layout." },
          { vi: "Dùng chung một tệp CSS; chia cột đúng bằng flex.", en: "Shares one CSS file; splits columns correctly with flex." },
          { vi: "Tìm và sửa được liên kết hỏng.", en: "Finds and fixes broken links." }
        ],
        ngonNgu: [
          { vi: "Đọc đúng layout, banner, footer, consistent.", en: "Reads layout, banner, footer and consistent correctly." },
          { vi: "Trình bày sản phẩm bằng 3–4 câu tiếng Anh.", en: "Presents the product in 3–4 English sentences." }
        ],
        exit: [
          { vi: "Viết dòng liên kết tới style.css.", en: "Write the link line to style.css." },
          { vi: "Viết flex cho bốn khối bằng nhau, không có lề.", en: "Write flex for four equal blocks with no margin." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: một tệp CSS cho nhiều trang", en: "Warm-up: one CSS file for many pages" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu dự án; làm quen từ vựng; thấy lợi ích của CSS dùng chung.", en: "Know the project goals; meet the key words; see why a shared CSS file helps." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu dự án (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the project (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Can one CSS file style every page?", "Một tệp CSS có định dạng được mọi trang không?"]] },
          thucHien: { vi: "Cặp đôi thảo luận; chơi ghép thẻ.", en: "Pairs discuss; they play the matching game.", noi: [["We only need to change one file.", "Ta chỉ cần sửa một tệp."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["Each page needs a link line in head.", "Mỗi trang cần một dòng link trong head."]] },
          ketLuan: { vi: "GV chốt và giao dự án website câu lạc bộ.", en: "T sums up and sets the club website project.", noi: [["Today you build a club website.", "Hôm nay các em làm website câu lạc bộ."]] }
        } },
      { ten: { vi: "Lập kế hoạch và viết style.css", en: "Planning and writing style.css" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Thống nhất cấu trúc website; viết tệp CSS dùng chung; hiểu flex và @media.", en: "Agree on the site structure; write the shared CSS file; understand flex and @media." },
        noiDung: { vi: "Hoạt động 1 (thảo luận nhóm), Hình 18.1; Bước 1–2; giải thích flex, box-sizing, @media; chương trình chia cột.", en: "Activity 1 (group talk), Figure 18.1; Steps 1–2; flex, box-sizing and @media; the column program." },
        sanPham: { vi: "Sơ đồ website của nhóm; tệp style.css.", en: "Each group's site map; the style.css file." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu nhiệm vụ và Hoạt động 1 (slide 7), hướng dẫn Bước 1–2 (slide 8), giảng flex (slide 9), chạy chương trình (slide 10).", en: "T sets the task and Activity 1 (slide 7), guides Steps 1–2 (slide 8), explains flex (slide 9) and runs the program (slide 10).", noi: [["Plan first, then code.", "Lập kế hoạch trước, viết mã sau."]] },
          thucHien: { vi: "Nhóm vẽ sơ đồ, tạo thư mục clb, viết style.css.", en: "Groups draw a site map, make the clb folder and write style.css.", noi: [["Three blocks of 33.33% fill one row.", "Ba khối 33,33% lấp đầy một hàng."]] },
          baoCao: { vi: "Nhóm trình bày sơ đồ; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups present their maps; the class plays true/false (slide 11).", noi: [["Our site has four pages.", "Website của nhóm em có bốn trang."]] },
          ketLuan: { vi: "GV chốt cách chia cột và vị trí khối @media.", en: "T sums up column widths and where @media goes.", noi: [["Put @media at the end.", "Đặt @media ở cuối tệp."]] }
        } },
      { ten: { vi: "Làm trang chủ, trang con và kiểm tra", en: "Building the home page, the club pages and testing" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Làm index.html và các trang con; kiểm tra liên kết; mở rộng với biểu mẫu và hiệu ứng hover.", en: "Build index.html and the club pages; test the links; extend with a form and hover effects." },
        noiDung: { vi: "Bước 3–5; Hình 18.2; chương trình kiểm tra liên kết; luyện tập; lỗi thường gặp, vận dụng.", en: "Steps 3–5; Figure 18.2; the link checker; exercises; common mistakes and application." },
        sanPham: { vi: "Website câu lạc bộ hoàn chỉnh trong thư mục clb.", en: "The finished club website in the clb folder." },
        toChuc: {
          chuyenGiao: { vi: "GV hướng dẫn Bước 3 (slide 12), chạy chương trình (slide 13), Bước 4–5 (slide 14), giao luyện tập (slide 15), nêu lỗi thường gặp (slide 16).", en: "T guides Step 3 (slide 12), runs the program (slide 13), Steps 4–5 (slide 14), sets the exercises (slide 15) and shows common mistakes (slide 16).", noi: [["Duplicate the page and change only the content.", "Nhân bản trang và chỉ sửa phần nội dung."]] },
          thucHien: { vi: "Nhóm làm các trang, thử thu hẹp cửa sổ, kiểm tra liên kết.", en: "Groups build the pages, narrow the window and test the links.", noi: [["Every link works now.", "Mọi liên kết đều chạy rồi."]] },
          baoCao: { vi: "Vài nhóm chiếu website, trình bày bằng tiếng Anh.", en: "Some groups show their sites and present in English.", noi: [["Our site introduces two clubs.", "Website của nhóm em giới thiệu hai câu lạc bộ."]] },
          ketLuan: { vi: "GV nhận xét sản phẩm, chốt quy trình làm website.", en: "T comments on the products and sums up the workflow.", noi: [["Plan, style, build, test.", "Lập kế hoạch, định dạng, làm trang, kiểm tra."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ FLEX.", en: "A 6-box game; the FLEX crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá FLEX.", en: "Mystery box answers; the keyword FLEX." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; hoàn thiện trang đăng kí, thiết kế thứ hai; chuẩn bị Bài 19.", en: "Key points; finishing the sign-up page and a second design; preparing for Lesson 19." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 19 (slide 20).", en: "T comments and asks Ss to prepare Lesson 19 (slide 20).", noi: [["Next lesson we look at computer repair jobs.", "Bài sau ta tìm hiểu nghề sửa chữa máy tính."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính", en: "Topic 4. Solving problems with the help of computers" },
      tieu: { vi: "Bài 18. Thực hành tổng hợp thiết kế trang web", en: "Lesson 18. Web design practice" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Today you put all your HTML and CSS together.", "Chào cả lớp. Hôm nay các em kết hợp toàn bộ HTML và CSS."],
        ["Each group builds a small website for the school clubs.", "Mỗi nhóm làm một website nhỏ cho các câu lạc bộ của trường."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Thiết kế được một website nhỏ nhiều trang có bố cục, định dạng thống nhất.", en: "Design a small multi-page website with a consistent layout and style." },
          { vi: "Dùng chung một tệp CSS ngoài cho mọi trang.", en: "Share one external CSS file across all pages." },
          { vi: "Vận dụng tổng hợp HTML và CSS đã học để hoàn thành sản phẩm.", en: "Use all the HTML and CSS you have learnt to finish the product." }
        ] }
      ],
      giang: [["At the end, each group shows a working website.", "Cuối buổi, mỗi nhóm trình bày một website chạy được."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Làm việc nhóm trên một thư mục chung; dùng ảnh có quyền sử dụng; xem trang ở chế độ điện thoại (F12).", en: "Work as a group on one shared folder; use photos you may use; view the page in phone mode (F12)." }],
            [{ vi: "AI", en: "AI" }, "12.C2.1", { vi: "Nhờ AI gợi ý bảng màu hoặc tìm lỗi một đoạn CSS, rồi tự chạy thử và sửa.", en: "Ask AI for a colour scheme or to find a bug in some CSS, then test and fix it yourself." }]
          ] } }
      ],
      giang: [["AI can suggest; you must test every line yourself.", "AI có thể gợi ý; em phải tự chạy thử từng dòng."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["layout", "/ˈleɪaʊt/", "bố cục"],
            ["banner", "/ˈbænə/", "phần đầu trang (băng rôn)"],
            ["footer", "/ˈfʊtə/", "chân trang"],
            ["consistent", "/kənˈsɪstənt/", "thống nhất"],
            ["row", "/rəʊ/", "hàng"],
            ["wrap", "/ræp/", "xuống hàng"],
            ["broken link", "/ˈbrəʊkən lɪŋk/", "liên kết hỏng"],
            ["duplicate", "/ˈdjuːplɪkeɪt/", "nhân bản"]
          ] } }
      ],
      tu: [["layout", "/ˈleɪaʊt/", "bố cục"], ["consistent", "/kənˈsɪstənt/", "thống nhất"]],
      giang: [["A consistent site looks like one family of pages.", "Website thống nhất trông như một gia đình các trang."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Một tệp CSS cho nhiều trang?", en: "One CSS file for many pages?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Website của em có nhiều tệp HTML. Có thể chỉ dùng **một** tệp CSS để định dạng tất cả các trang không? Nếu được, cần làm những bước nào?", en: "Your website has many HTML files. Can **one** CSS file style all of them? If so, what are the steps?" } },
          { ma: "<head>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>" }],
          [{ hoi: { cau: { vi: "Lợi ích lớn nhất của tệp CSS dùng chung?", en: "What is the biggest benefit of a shared CSS file?" }, chon: [{ vi: "Trang tải chậm hơn", en: "Pages load more slowly" }, { vi: "Đổi giao diện chỉ cần sửa một tệp", en: "Change the look by editing one file" }, { vi: "Không cần thẻ head", en: "No head tag is needed" }], dung: 1, giai: { vi: "Các trang cùng phong cách; muốn đổi giao diện chỉ sửa style.css; mã HTML gọn hơn.", en: "The pages share one style; to change the look, edit style.css; the HTML stays short." } } }]
        ] }
      ],
      giang: [["Write the rules once, link them on every page.", "Viết mẫu một lần, liên kết ở mọi trang."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["<link>", "liên kết tệp CSS ngoài"],
          ["<header>", "phần đầu trang"],
          ["<footer>", "chân trang"],
          ["<main>", "nội dung chính"],
          ["<table>", "bảng"],
          ["<form>", "biểu mẫu"]
        ] } }
      ],
      giang: [["Match each tag with its job on the page.", "Ghép mỗi thẻ với vai trò của nó trên trang."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Nhiệm vụ", en: "Period 1 · 1. The task" },
      tieu: { vi: "Dự án: website các câu lạc bộ ngoại khoá", en: "Project: a website for the school clubs" },
      khoi: [
        { cot: [
          [{ p: { vi: "Website gồm trang chủ và các trang giới thiệu từng câu lạc bộ, bố cục và định dạng thống nhất.", en: "The site has a home page and a page for each club, with a consistent layout and style." } },
          { p: { vi: "**Hoạt động 1. Thảo luận nhóm.**", en: "**Activity 1. Group discussion.**" } },
          { so: [
            { vi: "Website gồm những trang nào, liên kết với nhau ra sao?", en: "Which pages does the site have, and how are they linked?" },
            { vi: "Mỗi câu lạc bộ cần đưa thông tin gì?", en: "What information does each club need?" },
            { vi: "Trình bày thế nào để vừa đẹp vừa thống nhất?", en: "How can the pages look good and consistent?" },
            { vi: "Làm sao cho website sinh động, hấp dẫn?", en: "How can the site be lively and attractive?" }
          ] }],
          [{ hinh: "tin12-bai18/tin12-h18-1.svg", alt: "Cấu trúc thư mục clb và sơ đồ liên kết giữa các trang", chu: { vi: "Hình 18.1. Cấu trúc thư mục và sơ đồ liên kết", en: "Figure 18.1. Folder structure and link map" } },
          { p: { vi: "Gợi ý: index.html liên kết tới the_thao.html, nghe_thuat.html (sau thêm dang_ki.html); mọi trang có liên kết về trang chủ.", en: "Idea: index.html links to the_thao.html and nghe_thuat.html (later dang_ki.html); every page links back home." } }]
        ] }
      ],
      giang: [["Agree on file names before anyone writes code.", "Thống nhất tên tệp trước khi ai đó viết mã."]],
      lenh: [["Draw your site map in five minutes.", "Vẽ sơ đồ website trong năm phút."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Bước 1–2", en: "Period 1 · 2. Steps 1–2" },
      tieu: { vi: "Chuẩn bị thư mục và viết style.css", en: "Preparing the folder and writing style.css" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "**Bước 1.** Tạo thư mục clb, thư mục con anh chứa banner.jpg, the_thao.jpg, nghe_thuat.jpg; các tệp HTML và style.css nằm ngay trong clb.", en: "**Step 1.** Make the clb folder with a sub-folder anh holding banner.jpg, the_thao.jpg and nghe_thuat.jpg; the HTML files and style.css sit in clb." },
            { vi: "**Bước 2.** Bố cục: phần đầu .banner, nội dung (trang chủ có vùng .slogan với một hàng .row ba khối .block_3), chân trang footer.", en: "**Step 2.** Layout: a .banner header, the content (the home page has a .slogan area with one .row of three .block_3 blocks) and a footer." }
          ] },
          { ma: "* { box-sizing: border-box; }\nbody { margin: 0; font-family: Arial, sans-serif; }\n.banner { background-color: #1d6fa5;\n  background-image: url(\"anh/banner.jpg\");\n  background-size: cover; padding: 60px 20px;\n  text-align: center; color: white; }" }],
          [{ ma: ".slogan { background-color: rgb(248, 249, 250);\n  text-align: center; padding: 30px 20px; }\n.row { display: flex; flex-wrap: wrap; }\n.block_3 { flex: 0 0 33.33%; padding: 0 12px; }\n.noi-dung { max-width: 900px; margin: 0 auto; }\nfooter { background-color: #10263a; color: white;\n  text-align: center; padding: 16px; }\nfooter a { color: #f5a524; margin: 0 8px; }\n@media only screen and (max-width: 600px) {\n  .block_3 { flex: 0 0 100%; }\n}" }]
        ] }
      ],
      giang: [["The background colour shows while the photo is missing.", "Màu nền hiện ra khi chưa có ảnh."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · Mẫu mới: flex và @media", en: "Period 1 · New rules: flex and @media" },
      tieu: { vi: "Chia hàng thành cột bằng flex", en: "Splitting a row into columns with flex" },
      khoi: [
        { bang: {
          dau: [{ vi: "Mẫu", en: "Rule" }, { vi: "Tác dụng", en: "Effect" }],
          hang: [
            [".row { display: flex; flex-wrap: wrap; }", { vi: "Các khối con xếp thành hàng ngang; hết chỗ thì tự xuống hàng.", en: "Child blocks sit in a row; when there is no room they wrap." }],
            [".block_3 { flex: 0 0 33.33%; }", { vi: "Mỗi khối chiếm cố định 33,33% hàng: ba khối một hàng; tổng không vượt 100%.", en: "Each block takes a fixed 33.33% of the row: three per row; the total must not go over 100%." }],
            ["* { box-sizing: border-box; }", { vi: "Độ rộng đã gồm padding và viền, nên padding 12px không làm tràn hàng.", en: "The width includes padding and border, so 12px of padding does not overflow." }],
            ["@media … (max-width: 600px)", { vi: "Màn hình hẹp: mỗi khối chiếm cả hàng; đặt ở cuối tệp để thắng mẫu trên (cùng trọng số 10, viết sau).", en: "On narrow screens each block fills the row; put it last so it beats the rule above (same weight 10, written later)." }]
          ] } },
        { ghiNho: [{ vi: "Muốn n khối bằng nhau, mỗi khối lề m% hai bên: flex-basis = 100% / n − 2m%.", en: "For n equal blocks with an m% margin on both sides: flex-basis = 100% / n − 2m%." }] }
      ],
      giang: [["Normally div blocks stack; flex puts them side by side.", "Bình thường các div xếp chồng; flex đặt chúng cạnh nhau."]],
      hoiGV: [["Why does the @media block go at the end?", "Vì sao khối @media đặt ở cuối tệp?", "Vì mẫu .block_3 bên trong cùng trọng số với mẫu ở trên; viết sau mới thắng (Bài 17)."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Mấy khối vừa một hàng? (Python)", en: "How many blocks fit in a row? (Python)" },
      khoi: [
        { p: { vi: "Gõ số khối, flex-basis (%) và lề mỗi bên (%). Chương trình tính tổng độ rộng, cho biết có vừa một hàng không và gợi ý flex-basis đúng.", en: "Type the number of blocks, the flex-basis (%) and the margin on each side (%). The program adds up the width, says whether they fit in one row and suggests the right flex-basis." } },
        { py: "# Flex row planner: how many blocks fit in one row?\n# Input: number of blocks, flex-basis %, margin % on each side\nline = input(\"Blocks, basis %, margin % (e.g. 3 31 1): \")\nparts = line.replace(\",\", \" \").split()\nif len(parts) != 3:\n    print(\"Please type three numbers, e.g. 3 31 1\")\nelse:\n    try:\n        n = int(parts[0])\n        basis = float(parts[1])\n        margin = float(parts[2])\n    except ValueError:\n        n = -1\n        basis = margin = 0\n    if n <= 0 or basis <= 0 or margin < 0:\n        print(\"Blocks and basis must be positive; margin cannot be negative.\")\n    else:\n        one = basis + 2 * margin\n        total = n * one\n        print(\"Each block takes\", round(basis, 2), \"+ 2 x\", round(margin, 2), \"=\", round(one, 2), \"% of the row\")\n        print(\"All\", n, \"blocks need\", round(total, 2), \"%\")\n        per_row = int(100 // one) if one <= 100 else 0\n        if per_row == 0:\n            print(\"One block is wider than the row: it overflows.\")\n        elif total <= 100:\n            print(\"They fit in one row; space left:\", round(100 - total, 2), \"%\")\n        else:\n            rows = -(-n // per_row)\n            print(\"Too wide: only\", per_row, \"per row, so flex-wrap makes\", rows, \"rows\")\n        if n > 0 and per_row > 0:\n            print(\"Tip: for\", n, \"equal blocks with this margin, use flex: 0 0\", str(round(100 / n - 2 * margin, 2)) + \"%\")", vao: "3 31 1" },
        { p: { vi: "Thử: `4 25 1`; `3 40 0`; `4 23 1`.", en: "Try: `4 25 1`; `3 40 0`; `4 23 1`." } }
      ],
      giang: [["Four blocks of 25% plus margins go over 100%.", "Bốn khối 25% cộng thêm lề thì vượt 100%."]],
      lenh: [["Find the basis for four equal blocks with a 1% margin.", "Tìm flex-basis cho bốn khối bằng nhau, lề 1%."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Dòng <link> tới style.css đặt trong phần <head>.", en: "The <link> line to style.css goes in <head>.", dung: true },
          { vi: "Ba khối flex: 0 0 40% nằm vừa một hàng.", en: "Three blocks with flex: 0 0 40% fit in one row.", dung: false, giai: { vi: "3 × 40% = 120% > 100%: khối thứ ba xuống hàng.", en: "3 × 40% = 120% > 100%: the third block wraps." } },
          { vi: "Sửa một màu trong style.css thì mọi trang đổi theo.", en: "Change one colour in style.css and every page changes.", dung: true },
          { vi: "Khối @media nên đặt ở đầu tệp CSS.", en: "The @media block should go at the top of the CSS file.", dung: false, giai: { vi: "Đặt ở cuối, để mẫu bên trong (viết sau) thắng.", en: "Put it last so the rules inside (written later) win." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · Bước 3. Trang chủ", en: "Period 2 · Step 3. The home page" },
      tieu: { vi: "Viết trang chủ index.html", en: "Writing the home page index.html" },
      khoi: [
        { cot: [
          [{ ma: "<header class=\"banner\">\n  <h1>Các câu lạc bộ ngoại khoá</h1>\n  <p>Học tập – Rèn luyện – Sẻ chia</p>\n</header>\n<section class=\"slogan\">\n  <h2>Chọn câu lạc bộ em yêu thích</h2>\n  <div class=\"row\">\n    <div class=\"block_3\">\n      <h3>Thể thao</h3>\n      <p class=\"text-content\">Bóng đá, bóng chuyền...</p>\n      <p><a href=\"the_thao.html\">Xem chi tiết</a></p>\n    </div>\n    <!-- khối Nghệ thuật, khối Vì sao nên tham gia? -->\n  </div>\n</section>\n<footer>\n  <a href=\"index.html\">Trang chủ</a>\n  <a href=\"the_thao.html\">CLB Thể thao</a>\n  <a href=\"nghe_thuat.html\">CLB Nghệ thuật</a>\n</footer>" }],
          [{ hinh: "tin12-bai18/tin12-h18-2.svg", alt: "Bố cục trang chủ: banner, ba khối, chân trang", chu: { vi: "Hình 18.2. Bố cục trang chủ (mô phỏng)", en: "Figure 18.2. The home page layout (simulated)" } },
          { p: { vi: "Phần <head> có meta charset, meta viewport, title và dòng link tới style.css.", en: "The <head> has meta charset, meta viewport, the title and the link line to style.css." } }]
        ] }
      ],
      giang: [["The meta viewport line makes the page fit phone screens.", "Dòng meta viewport giúp trang vừa màn hình điện thoại."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Kiểm tra liên kết của website (Python)", en: "Checking the site's links (Python)" },
      khoi: [
        { p: { vi: "Gõ mỗi trang và các liên kết của nó theo dạng `trang: liên kết, liên kết`, các trang cách nhau dấu |. Chương trình tìm liên kết hỏng (phân biệt hoa thường), trang mồ côi và trang không có đường về trang chủ.", en: "Type each page and its links as `page: link, link`, with pages separated by |. The program finds broken links (case-sensitive), orphan pages and pages with no way home." } },
        { py: "# Website link checker: broken links, orphan pages, pages with no way home\n# Input: page: link, link | page: link ...   (names are case-sensitive)\nline = input(\"Pages and their links: \")\nsite = {}\norder = []\nfor part in line.split(\"|\"):\n    if \":\" not in part:\n        continue\n    page, links = part.split(\":\", 1)\n    page = page.strip()\n    if not page:\n        continue\n    site[page] = [x.strip() for x in links.split(\",\") if x.strip()]\n    order.append(page)\nif not order:\n    print(\"Type pages like: index.html: a.html, b.html | a.html: index.html\")\nelse:\n    home = \"index.html\" if \"index.html\" in site else order[0]\n    problems = 0\n    for page in order:\n        for link in site[page]:\n            if link not in site:\n                problems += 1\n                hint = \"\"\n                for p in site:\n                    if p.lower() == link.lower():\n                        hint = \" (did you mean \" + p + \"? names are case-sensitive)\"\n                if \" \" in link:\n                    hint = \" (no spaces in file names)\"\n                print(\"Broken link in\", page, \"->\", link + hint)\n    linked = set()\n    for page in order:\n        for link in site[page]:\n            if link != page:\n                linked.add(link)\n    for page in order:\n        if page != home and page not in linked:\n            problems += 1\n            print(\"Orphan page:\", page, \"- no other page links to it\")\n        if page != home and home not in site[page]:\n            problems += 1\n            print(\"No way home:\", page, \"has no link to\", home)\n    print(len(order), \"pages checked,\", problems, \"problem(s) found\")\n    if problems == 0:\n        print(\"Every link works and every page links back to\", home)", vao: "index.html: the_thao.html, nghe_thuat.html | the_thao.html: index.html | nghe_thuat.html: index.html, The_Thao.html" },
        { p: { vi: "Thử thêm `| dang_ki.html: index.html` mà chưa có trang nào liên kết tới dang_ki.html.", en: "Try adding `| dang_ki.html: index.html` before any page links to dang_ki.html." } }
      ],
      giang: [["Your computer may forgive capital letters; a web server will not.", "Máy em có thể bỏ qua chữ hoa; máy chủ web thì không."]],
      lenh: [["Type your own group's site and fix every problem.", "Gõ website của nhóm em và sửa hết lỗi."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Bước 4–5", en: "Period 2 · Steps 4–5" },
      tieu: { vi: "Tạo trang con và kiểm tra", en: "Making the club pages and testing" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Bước 4.** Nhân bản index.html thành the_thao.html; giữ <head>, <footer>; sửa tiêu đề banner và thay vùng slogan bằng nội dung riêng.", en: "**Step 4.** Duplicate index.html as the_thao.html; keep <head> and <footer>; change the banner title and replace the slogan area with the club's own content." } },
          { ma: "<main class=\"noi-dung\">\n  <p>CLB Thể thao gồm ba nhóm...</p>\n  <img src=\"anh/the_thao.jpg\" alt=\"Học sinh tập bóng chuyền\">\n  <h2>Lịch sinh hoạt</h2>\n  <table> ... </table>\n  <h2>Thành tích nổi bật</h2>\n  <ul> ... </ul>\n</main>" },
          { p: { vi: "Làm tương tự với nghe_thuat.html; thay lịch, thành tích bằng thông tin thật của trường.", en: "Do the same for nghe_thuat.html; use real school information for the schedule and achievements." } }],
          [{ p: { vi: "**Bước 5. Kiểm tra**", en: "**Step 5. Testing**" } },
          { ds: [
            { vi: "Nháy mọi liên kết: không có liên kết hỏng.", en: "Click every link: no broken links." },
            { vi: "Các trang cùng phần đầu, chân trang, kiểu chữ, màu.", en: "All pages share the header, footer, fonts and colours." },
            { vi: "Thu hẹp cửa sổ dưới 600 px: ba khối xếp dọc.", en: "Narrow the window below 600 px: the three blocks stack." },
            { vi: "Sửa một màu trong style.css, tải lại: mọi trang đổi theo.", en: "Change a colour in style.css and reload: every page changes." }
          ] }]
        ] }
      ],
      giang: [["Test like a visitor: click everything.", "Kiểm tra như người xem: nháy vào mọi thứ."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 3. Luyện tập", en: "Period 2 · 3. Practice" },
      tieu: { vi: "Trang đăng kí và hiệu ứng khi trỏ chuột", en: "A sign-up page and hover effects" },
      khoi: [
        { cot: [
          [{ p: { vi: "**1.** Tạo dang_ki.html có biểu mẫu: họ tên, lớp, chọn câu lạc bộ, buổi tham gia, nút gửi; thêm liên kết Đăng kí ở chân trang mọi trang.", en: "**1.** Make dang_ki.html with a form: name, class, club choice, available times and a submit button; add a sign-up link to every footer." } },
          { ma: "form { max-width: 420px; }\ninput[type=\"text\"], select { width: 100%; padding: 6px; }\ninput[type=\"submit\"] { padding: 8px 20px;\n  background-color: #1d6fa5; color: white; border: none; }" }],
          [{ p: { vi: "**2.** Trỏ chuột vào khối: nền đổi màu, tiêu đề đổi màu chữ.", en: "**2.** On hover a block changes background and its heading changes colour." } },
          { ma: ".block_3:hover { background-color: #dcf1ef; border-radius: 8px; }\n.block_3:hover h3 { color: #b42318; }\nfooter a:hover { color: white; }" },
          { bang: {
            dau: [{ vi: "Bộ chọn", en: "Selector" }, { vi: "Trọng số", en: "Weight" }],
            hang: [
              [".block_3 h3", "11"],
              [".block_3:hover h3", "21"],
              ["footer a", "2"],
              ["footer a:hover", "12"]
            ] } }]
        ] }
      ],
      giang: [["Add these rules before the @media block.", "Thêm các mẫu này trước khối @media."]],
      lenh: [["Finish the form and test it on every page.", "Hoàn thành biểu mẫu và kiểm tra trên mọi trang."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Lỗi thường gặp – Vận dụng", en: "Period 2 · Common mistakes and application" },
      tieu: { vi: "Lỗi thường gặp và một thiết kế khác", en: "Common mistakes and another design" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Tên tệp có dấu, khoảng trắng, sai hoa thường (The_Thao.html): liên kết hỏng trên máy chủ.", en: "File names with accents, spaces or the wrong case (The_Thao.html): broken links on a server." },
            { vi: "Quên dòng <link> ở một trang: trang đó không có định dạng.", en: "A page without the <link> line has no styles." },
            { vi: "url(anh\\banner.jpg) với dấu gạch ngược: trên web dùng /.", en: "url(anh\\banner.jpg) with a backslash: the web uses /." },
            { vi: "Có padding mà thiếu box-sizing: border-box: khối thứ ba bị đẩy xuống.", en: "Padding without box-sizing: border-box pushes the third block down." },
            { vi: "@media ở đầu tệp: giao diện điện thoại không đổi.", en: "@media at the top: the phone layout does not change." }
          ] }],
          [{ p: { vi: "**Vận dụng.** Đưa ra thiết kế khác: sao chép thành style2.css, đổi màu, phông, bo góc, đổ bóng; đổi href ở mọi trang.", en: "**Application.** Make another design: copy to style2.css, change colours, fonts, corners and shadows; change the href on every page." } },
          { ma: ".block_3 { flex: 0 0 31%; margin: 1%;\n  border-radius: 10px;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2); }\n/* 3 x (31% + 2%) = 99% */" }]
        ] }
      ],
      giang: [["Same HTML, new CSS, a whole new look.", "Cùng HTML, CSS mới, giao diện hoàn toàn mới."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Bố cục trang trong bài gồm những vùng nào?", en: "Which areas does each page have?" }, dap: { vi: "Phần đầu (banner), phần nội dung, chân trang.", en: "A banner, a content area and a footer." } },
          { cau: { vi: "Bốn khối bằng nhau, không lề: flex thế nào?", en: "Four equal blocks, no margin: which flex?" }, dap: { vi: "flex: 0 0 25%;", en: "flex: 0 0 25%;" } },
          { cau: { vi: "Cách nhanh nhất tạo nghe_thuat.html?", en: "The fastest way to make nghe_thuat.html?" }, chon: [{ vi: "Gõ lại từ đầu", en: "Type it again" }, { vi: "Nhân bản the_thao.html rồi sửa nội dung", en: "Duplicate the_thao.html and change the content" }, { vi: "Đổi tên style.css", en: "Rename style.css" }], dung: 1, dap: { vi: "Nhân bản rồi sửa phần nội dung.", en: "Duplicate it and change the content." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Trọng số của .block_3:hover h3?", en: "What is the weight of .block_3:hover h3?" }, dap: { vi: "21.", en: "21." } },
          { cau: { vi: "Đổi toàn bộ giao diện mà không sửa nội dung?", en: "Change the whole look without touching the content?" }, dap: { vi: "Chỉ sửa tệp CSS dùng chung (hoặc đổi sang tệp CSS mới).", en: "Edit only the shared CSS file (or switch to a new one)." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "FLEX", hang: [
          { dap: "FOOTER", vt: 0, goiY: { vi: "Vùng chân trang chứa các liên kết.", en: "The bottom area with the links." } },
          { dap: "LINK", vt: 0, goiY: { vi: "Thẻ nối trang HTML với tệp style.css.", en: "The tag that joins a page to style.css." } },
          { dap: "HEAD", vt: 1, goiY: { vi: "Phần của trang chứa dòng liên kết CSS.", en: "The part of a page that holds the CSS link line." } },
          { dap: "BOX", vt: 2, goiY: { vi: "…-sizing: border-box tính padding vào độ rộng.", en: "…-sizing: border-box counts padding in the width." } }
        ], loiKet: { vi: "FLEX – xếp các khối thành hàng, chia cột.", en: "FLEX – puts blocks in a row and splits columns." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Mọi trang dùng chung style.css qua dòng <link> trong <head>.", en: "Every page shares style.css through the <link> line in <head>." },
          { vi: "Bố cục thống nhất: banner – nội dung – chân trang; tạo trang mới bằng cách nhân bản.", en: "A consistent layout: banner – content – footer; make new pages by duplicating." },
          { vi: "display: flex chia cột; tổng tỉ lệ không vượt 100%; đường dẫn tương đối, tên tệp không dấu.", en: "display: flex splits columns; the total stays within 100%; use relative paths and plain file names." }
        ] },
        { so: [
          { vi: "Hoàn thiện trang dang_ki.html và hiệu ứng hover.", en: "Finish dang_ki.html and the hover effects." },
          { vi: "Vận dụng: làm thiết kế thứ hai bằng style2.css.", en: "Application: make a second design with style2.css." },
          { vi: "Chuẩn bị Bài 19. Dịch vụ sửa chữa và bảo trì máy tính.", en: "Prepare for Lesson 19. Computer repair and maintenance services." }
        ] }
      ],
      giang: [["Plan, style, build, test: that is how real sites are made.", "Lập kế hoạch, định dạng, làm trang, kiểm tra: website thật được làm như vậy."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 19. Dịch vụ sửa chữa và bảo trì máy tính.", en: "See you in Lesson 19. Computer repair and maintenance services." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Can one CSS file style many pages?", "Một tệp CSS có định kiểu cho nhiều trang được không?", "Yes, link it in every page (được, liên kết ở mọi trang)."]]}, "7": {"l": [["Plan the pages of your club website on paper.", "Lên kế hoạch các trang website câu lạc bộ trên giấy."]], "t": [["project", "/ˈprɒdʒekt/", "dự án"], ["home page", "/həʊm peɪdʒ/", "trang chủ"]]}, "8": {"g": [["Put style.css in the same folder and link it in the head of each page.", "Đặt style.css cùng thư mục và liên kết trong phần head mỗi trang."]]}, "9": {"g": [["display: flex puts blocks side by side in a row.", "display: flex đặt các khối cạnh nhau trên một hàng."]], "t": [["flex", "/fleks/", "bố cục linh hoạt"], ["column", "/ˈkɒləm/", "cột"]]}, "10": {"q": [["If flex-basis is 30%, how many blocks fit in one row?", "Nếu flex-basis 30% thì một hàng chứa mấy khối?", "Three (ba khối)."]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"l": [["Type the home page and open it in your browser.", "Gõ trang chủ và mở bằng trình duyệt."]]}, "13": {"m": "Cho HS cố tình gõ sai tên tệp trong liên kết để chương trình chỉ ra liên kết hỏng."}, "14": {"l": [["Test every link on every page.", "Kiểm tra mọi liên kết trên mọi trang."]]}, "15": {"t": [["sign-up", "/ˈsaɪn ʌp/", "đăng kí"]], "m": "Biểu mẫu chỉ để luyện; không thu thông tin thật của HS."}, "16": {"q": [["Why should file names have no accents or spaces?", "Vì sao tên tệp không nên có dấu, dấu cách?", "Links may break on the web server (liên kết dễ lỗi)."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["How do many pages share one style?", "Nhiều trang dùng chung một kiểu bằng cách nào?", "Link the same style.css in each page."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
