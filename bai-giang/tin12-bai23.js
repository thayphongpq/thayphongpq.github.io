/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 23. Chuẩn bị xây dựng trang web · Chủ đề 7. Ứng dụng tin học · 2 tiết
   Nguồn: trang tóm tắt tin-hoc/tin12-bai23.html (theo SGK Tin học 12 KNTT và bài giảng của thầy; hình do trang vẽ để tóm tắt).
   Ví dụ xuyên suốt Chủ đề 7: dự án trang web “Việt Nam – Vẻ đẹp tiềm ẩn”, làm bằng Google Sites.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) là tôi suy ra và để trống mã năng lực số, AI;
   số hiệu hình theo trang tóm tắt, có thể khác SGK; các website SGK gợi ý ở phần luyện tập được nêu chung, giao diện có thể đã đổi.
   Hai chương trình Python tự viết, chỉ để minh hoạ: xếp phần tử vào đầu, thân, chân trang; dựng cây dàn ý trang web từ các liên kết.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai23/. */
window.BAI_GIANG = {
  ma: "tin12-bai23",
  tieuDe: { vi: "Bài 23. Chuẩn bị xây dựng trang web", en: "Lesson 23. Preparing to build a website" },
  tomTat: "../tin-hoc/tin12-bai23.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 các phần của trang web, định hình ý tưởng; tiết 2 thiết kế, phần mềm, tư liệu (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Phòng máy nối Internet, ti vi (hoặc máy chiếu); bài giảng song ngữ này; một vài trang báo điện tử, trang trường đại học để phân tích.", en: "An Internet computer room, a TV (or projector); this bilingual slideshow; a few news and university websites to analyse." },
        { vi: "Phiếu từ vựng, Worksheet 23 (Phụ lục 2, 3); giấy A3 để phác thảo dàn ý.", en: "The vocabulary handout, Worksheet 23 (Appendices 2 and 3); A3 paper for sketching outlines." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi, bút màu.", en: "Informatics 12 textbook (Applied Informatics), notebook, coloured pens." },
        { vi: "Mở trước một trang web em hay xem, để ý các phần của trang.", en: "Open a website you often visit and notice its parts." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: HS dùng tiếng Anh cho tên các phần trang web (header, body, footer, favicon, navigation bar) và mẫu câu mô tả bố cục, mục đích, đối tượng; bảng từ (slide 4), Worksheet 23. Lớp mới làm quen: Mức 2 – gọi tên phần bằng tiếng Anh, mô tả bằng tiếng Việt. Lớp chuyên sâu: Mức 4 – trình bày cả bản thiết kế bằng tiếng Anh.", en: "Level 3: Ss use English for the parts of a web page (header, body, footer, favicon, navigation bar) and phrases to describe layout, purpose and audience; word list (slide 4), Worksheet 23. New classes: Level 2 – name the parts in English, describe them in Vietnamese. Advanced classes: Level 4 – present the whole design in English." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 23; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "header", am: "/ˈhedə/", nghia: "phần đầu trang", cau: "The logo is in the header." },
        { tu: "body", am: "/ˈbɒdi/", nghia: "phần thân trang", cau: "The body shows articles in blocks." },
        { tu: "footer", am: "/ˈfʊtə/", nghia: "phần chân trang", cau: "The copyright notice is in the footer." },
        { tu: "favicon", am: "/ˈfævɪkɒn/", nghia: "biểu tượng nhỏ trên thẻ trình duyệt", cau: "The favicon appears on the browser tab." },
        { tu: "layout", am: "/ˈleɪaʊt/", nghia: "bố cục", cau: "A clear layout makes the page easy to read." },
        { tu: "navigation bar", am: "/ˌnævɪˈɡeɪʃn bɑː/", nghia: "thanh điều hướng", cau: "Use the navigation bar to open other pages." },
        { tu: "purpose", am: "/ˈpɜːpəs/", nghia: "mục đích", cau: "The purpose of our site is to show Viet Nam's beauty." },
        { tu: "audience", am: "/ˈɔːdiəns/", nghia: "đối tượng người xem", cau: "Our audience is people who love travel." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả vị trí phần tử", en: "Describing where elements are" }, mau: ["The logo is at the top left of the header.", "The contact details are in the footer."] },
          { chucNang: { vi: "Nêu mục đích và đối tượng", en: "Stating purpose and audience" }, mau: ["The purpose of this site is to …", "It is for people who …"] },
          { chucNang: { vi: "Nhận xét thiết kế", en: "Commenting on a design" }, mau: ["The colours are calm and easy on the eyes.", "There are too many fonts, so it looks busy."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi phân tích trang web mẫu và khi giới thiệu ý tưởng, dàn ý trang web của nhóm.", en: "Ss use English when analysing sample websites and presenting their group's idea and outline." }
      },
      c4: {
        content: { vi: "Ba phần của trang web; ba bước chuẩn bị: định hình ý tưởng, xây dựng thiết kế (dàn ý, bố cục, mĩ thuật), chọn phần mềm và chuẩn bị tư liệu; lí do chọn Google Sites.", en: "The three parts of a web page; three preparation steps: shaping the idea, designing (outline, layout, visual style), choosing software and preparing materials; why Google Sites." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả vị trí, nêu mục đích, nhận xét thiết kế.", en: "Use the frames in b) to describe positions, state purpose and comment on designs." },
        cognition: { vi: "Phân tích thiết kế trang web có sẵn; lập dàn ý nhiều cấp; chọn phông, màu hợp lí.", en: "Analyse existing websites; build a multi-level outline; choose suitable fonts and colours." },
        culture: { vi: "Quảng bá vẻ đẹp Việt Nam; tôn trọng bản quyền tư liệu, ghi nguồn.", en: "Promote the beauty of Viet Nam; respect copyright of materials and cite sources." }
      },
      phieu: {
        tomTat: [
          "A web page has three parts: header, body and footer.",
          "Step 1 – Shape the idea: purpose, audience, content and design requirements.",
          "Step 2 – Design: outline (which pages and how they link), layout, fonts and colours.",
          "Step 3 – Choose software (Google Sites) and prepare materials (logo, favicon, pictures, text, maps, forms)."
        ],
        viDu: {
          de: "Plan the website “Viet Nam – Hidden beauty”.",
          buoc: [
            "Step 1 – Purpose: introduce Viet Nam's nature, culture and people; audience: people who want to learn about Viet Nam.",
            "Step 2 – Outline: Home → region pages → place pages; each page has a header, body and footer.",
            "Step 3 – Use Google Sites; collect a logo, favicon, photos with permission, text and maps in one folder."
          ]
        },
        cau: [
          { loai: "chon", de: "Where is the copyright notice usually placed?", chon: ["Header", "Body", "Footer", "Navigation bar"], dung: 2, dap: "C. Footer." },
          { loai: "ghep", de: "Match each element with its part of the page.", cap: [["Logo", "header"], ["Article blocks", "body"], ["Contact details", "footer"], ["Search box", "header"]], dap: "1 – a; 2 – b; 3 – c; 4 – a." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "A favicon is the same as the logo in the header.", dung: false }, { en: "You should make an outline before building the site.", dung: true }, { en: "Using six different fonts makes a page easier to read.", dung: false }, { en: "Google Sites stores its data on Google Drive.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "The site has 1 home page, 3 region pages and 2 place pages for each region. How many pages in total?", dap: "1 + 3 + 3 × 2 = 10 pages." },
          { loai: "giaiThich", de: "Explain in English why you should make an outline before building a website.", dap: "Without an outline you may miss pages or link them badly and have to redo the work." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 23; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Chỉ ra được ba phần của trang web và các phần tử thường có.", en: "Identifies the three parts of a web page and their usual elements." },
          { vi: "Nêu được ba bước chuẩn bị xây dựng trang web.", en: "States the three steps to prepare a website." },
          { vi: "Phác thảo được dàn ý, bố cục cho trang web của nhóm.", en: "Sketches an outline and layout for the group's website." }
        ],
        ngonNgu: [
          { vi: "Mô tả vị trí 3 phần tử bằng tiếng Anh.", en: "Describes where 3 elements are in English." },
          { vi: "Nêu mục đích và đối tượng của trang web bằng tiếng Anh.", en: "States the site's purpose and audience in English." }
        ],
        exit: [
          { vi: "Kể ba phần tử của phần đầu trang.", en: "Name three elements of a header." },
          { vi: "Nêu ba bước chuẩn bị xây dựng trang web.", en: "List the three preparation steps." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: trang web chia thành mấy phần?", en: "Warm-up: how many parts does a web page have?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nhận ra ba phần của trang web.", en: "Know the objectives; meet the key words; notice the three parts of a web page." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), cho HS mở một trang báo (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), has Ss open a news site (slide 5) and explains the matching game (slide 6).", noi: [["Look from the top to the bottom. How many parts can you see?", "Nhìn từ trên xuống dưới. Em thấy mấy phần?"]] },
          thucHien: { vi: "Cặp đôi quan sát trang web, ghi các phần.", en: "Pairs look at a website and note its parts.", noi: [["The logo and menu are at the top.", "Logo và bảng chọn ở trên cùng."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["The contact details are at the bottom.", "Thông tin liên hệ ở cuối trang."]] },
          ketLuan: { vi: "GV chốt ba phần và giới thiệu dự án “Việt Nam – Vẻ đẹp tiềm ẩn”.", en: "T sums up the three parts and introduces the project “Viet Nam – Hidden beauty”.", noi: [["This topic, we build a website together.", "Trong chủ đề này, ta cùng xây dựng một trang web."]] }
        } },
      { ten: { vi: "Đặc điểm chung và định hình ý tưởng", en: "Common features and shaping the idea" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nêu phần tử của đầu, thân, chân trang; xác định mục đích, đối tượng, yêu cầu.", en: "State the elements of the header, body and footer; set the purpose, audience and requirements." },
        noiDung: { vi: "Hình 23.1, bảng phần đầu trang; thân và chân trang; ba bước, Hình 23.2, bảng định hình ý tưởng; chương trình xếp phần tử.", en: "Figure 23.1, the header table; body and footer; three steps, Figure 23.2, the idea table; the element sorter program." },
        sanPham: { vi: "Bảng phân tích một trang web; bảng ý tưởng của nhóm.", en: "An analysis of one website; the group's idea table." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng ba phần (slide 7, 8), ba bước và ý tưởng (slide 9), chạy chương trình (slide 10).", en: "T explains the three parts (slides 7, 8) and the steps and idea (slide 9) and runs the program (slide 10).", noi: [["What is the purpose of your site?", "Mục đích trang web của em là gì?"]] },
          thucHien: { vi: "Nhóm phân tích một trang báo; lập bảng ý tưởng.", en: "Groups analyse a news site and fill in the idea table.", noi: [["Our audience is students.", "Đối tượng của nhóm em là học sinh."]] },
          baoCao: { vi: "Nhóm trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups present; the class plays true/false (slide 11).", noi: [["The favicon is on the browser tab.", "Favicon nằm trên thẻ trình duyệt."]] },
          ketLuan: { vi: "GV chốt các phần tử và cách định hình ý tưởng.", en: "T sums up the elements and how to shape an idea.", noi: [["A clear purpose guides every choice.", "Mục đích rõ ràng định hướng mọi lựa chọn."]] }
        } },
      { ten: { vi: "Xây dựng thiết kế, chọn phần mềm và tư liệu", en: "Designing, choosing software and materials" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Lập dàn ý nhiều cấp; chọn bố cục, phông, màu; nêu lí do chọn Google Sites; chuẩn bị tư liệu.", en: "Build a multi-level outline; choose layout, fonts and colours; explain why Google Sites; prepare materials." },
        noiDung: { vi: "Dàn ý, Hình 23.3; chương trình dựng cây dàn ý; mĩ thuật; phần mềm, tư liệu; lỗi thường gặp, luyện tập, vận dụng.", en: "The outline, Figure 23.3; the outline tree program; visual style; software and materials; common mistakes, practice and application." },
        sanPham: { vi: "Phác thảo dàn ý, bố cục trên giấy A3; danh sách tư liệu.", en: "An outline and layout sketch on A3 paper; a list of materials." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng dàn ý (slide 12), chạy chương trình (slide 13), mĩ thuật (slide 14), phần mềm và tư liệu (slide 15).", en: "T explains the outline (slide 12), runs the program (slide 13) and explains visual style (slide 14) and software and materials (slide 15).", noi: [["Draw the outline before you build.", "Vẽ dàn ý trước khi làm."]] },
          thucHien: { vi: "Nhóm phác thảo dàn ý, bố cục, chọn phông và màu.", en: "Groups sketch the outline and layout and choose fonts and colours.", noi: [["We use two fonts and a calm blue colour.", "Nhóm em dùng hai phông và màu xanh dịu."]] },
          baoCao: { vi: "Nhóm dán bản phác thảo, các nhóm góp ý.", en: "Groups display their sketches and give feedback.", noi: [["Your outline has three levels.", "Dàn ý của nhóm bạn có ba cấp."]] },
          ketLuan: { vi: "GV chốt, nhắc lỗi thường gặp (slide 16).", en: "T sums up and reminds Ss of common mistakes (slide 16).", noi: [["Keep your materials in one folder.", "Để tư liệu chung một thư mục."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ SITES.", en: "A 6-box game; the SITES crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá SITES.", en: "Mystery box answers; the keyword SITES." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; chuẩn bị tư liệu; chuẩn bị Bài 24.", en: "Key points; preparing materials; preparing for Lesson 24." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 24 (slide 20).", en: "T comments and asks Ss to prepare Lesson 24 (slide 20).", noi: [["Next lesson we build the header in Google Sites.", "Bài sau ta làm phần đầu trang trên Google Sites."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 7. Ứng dụng tin học", en: "Topic 7. Applied informatics" },
      tieu: { vi: "Bài 23. Chuẩn bị xây dựng trang web", en: "Lesson 23. Preparing to build a website" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Dự án: “Việt Nam – Vẻ đẹp tiềm ẩn” · 2 tiết", en: "Project: “Viet Nam – Hidden beauty” · 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Today we start our own website project.", "Chào cả lớp. Hôm nay ta bắt đầu dự án trang web của mình."],
        ["Good websites are planned before they are built.", "Trang web tốt được lên kế hoạch trước khi làm."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết các thành phần chính của trang web: đầu trang, thân trang, chân trang.", en: "Know the main parts of a web page: header, body and footer." },
          { vi: "Biết các bước chuẩn bị: định hình ý tưởng, xây dựng thiết kế, chọn phần mềm và chuẩn bị tư liệu.", en: "Know the preparation steps: shape the idea, design, choose software and prepare materials." },
          { vi: "Phân tích thiết kế một số trang web và phác thảo thiết kế trang web của mình.", en: "Analyse the design of some websites and sketch a design for your own." }
        ] }
      ],
      giang: [["By the end, your group will have a plan on paper.", "Cuối bài, nhóm em sẽ có bản kế hoạch trên giấy."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Phân tích trang web, lập kế hoạch nội dung số, quản lí tư liệu, tôn trọng bản quyền.", en: "Analyse websites, plan digital content, organise materials, respect copyright." }],
            [{ vi: "AI", en: "AI" }, "—", { vi: "Nhờ AI gợi ý bảng màu, ý tưởng dàn ý; nhóm tự chọn và chỉnh cho phù hợp.", en: "Ask AI for colour palettes or outline ideas; the group chooses and adjusts them." }]
          ] } }
      ],
      giang: [["AI can suggest ideas, but the design decisions are yours.", "AI có thể gợi ý, nhưng quyết định thiết kế là của em."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["header", "/ˈhedə/", "phần đầu trang"],
            ["body", "/ˈbɒdi/", "phần thân trang"],
            ["footer", "/ˈfʊtə/", "phần chân trang"],
            ["favicon", "/ˈfævɪkɒn/", "biểu tượng nhỏ trên thẻ trình duyệt"],
            ["layout", "/ˈleɪaʊt/", "bố cục"],
            ["navigation bar", "/ˌnævɪˈɡeɪʃn bɑː/", "thanh điều hướng"],
            ["purpose", "/ˈpɜːpəs/", "mục đích"],
            ["audience", "/ˈɔːdiəns/", "đối tượng người xem"]
          ] } }
      ],
      tu: [["favicon", "/ˈfævɪkɒn/", "biểu tượng trên thẻ"], ["audience", "/ˈɔːdiəns/", "đối tượng người xem"]],
      giang: [["Web designers around the world use these words.", "Người thiết kế web khắp thế giới dùng các từ này."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trang web được chia thành mấy phần?", en: "How many parts does a web page have?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Mở trang web của một tờ báo điện tử hoặc một trường đại học. Quan sát từ trên xuống dưới: trang được chia thành mấy phần? Mỗi phần thường chứa gì?", en: "Open a news website or a university website. Look from top to bottom: how many parts are there? What does each part usually hold?" } }],
          [{ hoi: { cau: { vi: "Thông tin liên hệ thường nằm ở đâu?", en: "Where are the contact details usually placed?" }, chon: [{ vi: "Đầu trang", en: "The header" }, { vi: "Thân trang", en: "The body" }, { vi: "Chân trang", en: "The footer" }], dung: 2, giai: { vi: "Đầu trang: logo, tên trang, bảng chọn, tìm kiếm; thân trang: bài viết, hình, video theo khối; chân trang: bản quyền, liên hệ, mạng xã hội.", en: "Header: logo, site name, menu, search; body: articles, pictures, videos in blocks; footer: copyright, contact, social media." } } }]
        ] }
      ],
      giang: [["Almost every website has the same three parts.", "Hầu hết trang web đều có ba phần giống nhau."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["Logo", "phần đầu trang"],
          ["Favicon", "thẻ trình duyệt"],
          ["Khối bài viết", "phần thân trang"],
          ["Bản quyền", "phần chân trang"],
          ["Thanh điều hướng", "liên kết tới các trang khác"],
          ["Ô tìm kiếm", "tìm nội dung trong website"]
        ] } }
      ],
      giang: [["Match each element with where it belongs.", "Ghép mỗi phần tử với vị trí của nó."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Đặc điểm chung của trang web", en: "Period 1 · 1. Common features of web pages" },
      tieu: { vi: "Phần đầu trang (header)", en: "The header" },
      khoi: [
        { cot: [
          [{ hinh: "tin12-bai23/tin12-h23-1.svg", alt: "Ba phần chính của một trang web: đầu trang, thân trang, chân trang", chu: { vi: "Hình 23.1. Ba phần chính của trang web", en: "Figure 23.1. The three main parts of a web page" } },
          { p: { vi: "Phần đầu trang như trang bìa thu gọn của cuốn sách: người xem nhận ra ngay trang web là gì và đi tới đâu.", en: "The header is like a small book cover: visitors see at once what the site is and where to go." } }],
          [{ bang: {
            dau: [{ vi: "Thành phần", en: "Element" }, { vi: "Ý nghĩa", en: "Meaning" }],
            hang: [
              [{ vi: "Logo", en: "Logo" }, { vi: "Biểu trưng, thương hiệu", en: "The brand symbol" }],
              [{ vi: "Favicon", en: "Favicon" }, { vi: "Hình nhỏ trên thẻ trình duyệt", en: "A small icon on the browser tab" }],
              [{ vi: "Tên trang, địa chỉ (URL)", en: "Site name, address (URL)" }, { vi: "Trên thẻ, đầu trang, thanh địa chỉ", en: "On the tab, the header, the address bar" }],
              [{ vi: "Hình nền, tiêu đề", en: "Background, title" }, { vi: "Tạo ấn tượng, nêu chủ đề", en: "Make an impression, state the theme" }],
              [{ vi: "Tóm tắt nổi bật", en: "Highlight" }, { vi: "Câu giới thiệu, khẩu hiệu", en: "A short intro or slogan" }],
              [{ vi: "Thanh điều hướng", en: "Navigation bar" }, { vi: "Liên kết tới các trang khác", en: "Links to other pages" }],
              [{ vi: "Tìm kiếm", en: "Search" }, { vi: "Ô tìm nội dung", en: "A box to find content" }]
            ] } }]
        ] }
      ],
      giang: [["Find these elements on the website you opened.", "Tìm các phần tử này trên trang web em vừa mở."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Thân trang và chân trang", en: "Period 1 · The body and the footer" },
      tieu: { vi: "Phần thân trang (body) và chân trang (footer)", en: "The body and the footer" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Thân trang** chứa nội dung, trình bày theo **bố cục hình khối**: mỗi khối (thường hình chữ nhật) là một nội dung với tiêu đề riêng; khối có thể chứa văn bản, hình ảnh, âm thanh, video, biểu mẫu, bản đồ.", en: "**The body** holds the content in a **block layout**: each block (usually a rectangle) is one item with its own heading; a block can hold text, pictures, sound, video, forms or maps." } }],
          [{ p: { vi: "**Chân trang** ở cuối trang: giới thiệu thương hiệu, bản quyền, bảo mật, thông tin nhấn mạnh, liên hệ, liên kết mạng xã hội.", en: "**The footer** is at the bottom: brand intro, copyright, privacy, key information, contact details, social media links." } }]
        ] },
        { hoi: { cau: { vi: "Tên trang web và logo đặt ở phần nào?", en: "Where are the site name and logo placed?" }, chon: [{ vi: "Đầu trang", en: "The header" }, { vi: "Thân trang", en: "The body" }, { vi: "Chân trang", en: "The footer" }], dung: 0, giai: { vi: "Ở đầu trang; thông tin liên hệ ở chân trang.", en: "In the header; contact details go in the footer." } } }
      ],
      giang: [["Think of the body as a set of boxes on a shelf.", "Hãy hình dung thân trang như các hộp xếp trên kệ."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Các bước chuẩn bị · a) Định hình ý tưởng", en: "Period 1 · 2. Preparation steps · a) Shaping the idea" },
      tieu: { vi: "Ba bước chuẩn bị và định hình ý tưởng", en: "Three steps and shaping the idea" },
      khoi: [
        { cot: [
          [{ hinh: "tin12-bai23/tin12-h23-3.svg", alt: "Ba bước chuẩn bị xây dựng trang web", chu: { vi: "Hình 23.2. Ba bước chuẩn bị", en: "Figure 23.2. Three preparation steps" } }],
          [{ bang: {
            dau: [{ vi: "Câu hỏi", en: "Question" }, { vi: "Dự án “Việt Nam – Vẻ đẹp tiềm ẩn”", en: "Project “Viet Nam – Hidden beauty”" }],
            hang: [
              [{ vi: "Mục đích", en: "Purpose" }, { vi: "Giới thiệu vẻ đẹp thiên nhiên, văn hoá, con người Việt Nam", en: "Introduce Viet Nam's nature, culture and people" }],
              [{ vi: "Đối tượng", en: "Audience" }, { vi: "Người yêu thích, muốn tìm hiểu Việt Nam (trong và ngoài nước)", en: "People who want to learn about Viet Nam (at home and abroad)" }],
              [{ vi: "Yêu cầu nội dung", en: "Content" }, { vi: "Nét đẹp riêng của mỗi vùng miền, văn hoá truyền thống", en: "The special beauty of each region and traditional culture" }],
              [{ vi: "Yêu cầu hình thức", en: "Design" }, { vi: "Đẹp, sinh động, bố cục hợp lí, nhiều dạng thông tin, có tương tác", en: "Attractive, lively, clear layout, varied media, interactive" }]
            ] } }]
        ] }
      ],
      giang: [["Answer these four questions for your own site idea.", "Trả lời bốn câu hỏi này cho ý tưởng trang web của em."]],
      lenh: [["Fill in the idea table with your group.", "Điền bảng ý tưởng cùng nhóm."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Phần tử này thuộc phần nào? (Python)", en: "Which part does this element belong to? (Python)" },
      khoi: [
        { p: { vi: "Gõ các phần tử em thấy trên một trang web (bằng tiếng Anh), cách nhau dấu phẩy. Chương trình xếp chúng vào đầu, thân, chân trang theo từ khoá; phần tử lạ để em tự quyết.", en: "Type the elements you see on a web page (in English), separated by commas. The program sorts them into header, body and footer by keywords; unknown ones are for you to decide." } },
        { py: "# Which part of the web page? header, body or footer\nHEAD = [\"logo\", \"favicon\", \"site name\", \"title\", \"banner\", \"background\", \"slogan\", \"menu\", \"navigation\", \"search\"]\nFOOT = [\"copyright\", \"contact\", \"address\", \"phone\", \"email\", \"privacy\", \"social\", \"license\", \"sponsor\"]\nBODY = [\"article\", \"picture\", \"image\", \"video\", \"map\", \"form\", \"news\", \"post\", \"audio\", \"block\"]\nline = input(\"Page elements, comma-separated: \")\nparts = {\"header\": [], \"body\": [], \"footer\": [], \"?\": []}\nfor item in line.split(\",\"):\n    it = item.strip()\n    low = it.lower()\n    if not it:\n        continue\n    if any(k in low for k in HEAD):\n        parts[\"header\"].append(it)\n    elif any(k in low for k in FOOT):\n        parts[\"footer\"].append(it)\n    elif any(k in low for k in BODY):\n        parts[\"body\"].append(it)\n    else:\n        parts[\"?\"].append(it)\nfor p in [\"header\", \"body\", \"footer\"]:\n    print(p.upper() + \":\", \", \".join(parts[p]) if parts[p] else \"(nothing yet)\")\nif parts[\"?\"]:\n    print(\"Decide yourself:\", \", \".join(parts[\"?\"]))\nif not parts[\"header\"] or not parts[\"footer\"]:\n    print(\"Tip: a good page has all three parts.\")", vao: "Logo, menu bar, search box, article about Ha Giang, map, copyright, contact email, weather widget" },
        { p: { vi: "Chương trình chỉ đoán theo từ khoá; người thiết kế mới là người quyết định.", en: "The program only guesses by keywords; the designer makes the final decision." } }
      ],
      giang: [["Where would you put the weather widget?", "Em sẽ đặt ô thời tiết ở đâu?"]],
      lenh: [["List the elements of your group's home page.", "Liệt kê các phần tử trang chủ của nhóm."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Favicon chính là logo ở đầu trang.", en: "The favicon is the logo in the header.", dung: false, giai: { vi: "Favicon là biểu tượng nhỏ trên thẻ trình duyệt.", en: "The favicon is the small icon on the browser tab." } },
          { vi: "Thân trang thường được trình bày theo khối.", en: "The body is usually laid out in blocks.", dung: true },
          { vi: "Bản quyền thường đặt ở đầu trang.", en: "Copyright is usually placed in the header.", dung: false, giai: { vi: "Bản quyền đặt ở chân trang.", en: "It goes in the footer." } },
          { vi: "Định hình ý tưởng gồm xác định mục đích và đối tượng.", en: "Shaping the idea includes setting the purpose and audience.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · b) Xây dựng thiết kế: dàn ý, bố cục", en: "Period 2 · b) Designing: outline and layout" },
      tieu: { vi: "Dàn ý ba cấp của dự án", en: "The project's three-level outline" },
      khoi: [
        { cot: [
          [{ hinh: "tin12-bai23/tin12-h23-2.svg", alt: "Dàn ý trang web Việt Nam – Vẻ đẹp tiềm ẩn: trang chủ, trang vùng miền, trang địa danh", chu: { vi: "Hình 23.3. Dàn ý trang web", en: "Figure 23.3. The site outline" } }],
          [{ ds: [
            { vi: "**Dàn ý:** trang web gồm những trang nào, quan hệ giữa các trang.", en: "**Outline:** which pages the site has and how they link." },
            { vi: "Cấp 1 – trang chủ: thông tin nổi bật.", en: "Level 1 – home page: highlights." },
            { vi: "Cấp 2 – trang vùng miền: tổng quan đặc điểm vùng.", en: "Level 2 – region pages: an overview of each region." },
            { vi: "Cấp 3 – trang địa danh: chi tiết thiên nhiên, con người.", en: "Level 3 – place pages: details of nature and people." },
            { vi: "**Bố cục:** mỗi trang gồm đầu, thân (các khối), chân trang như Hình 23.1.", en: "**Layout:** every page has a header, a body (blocks) and a footer as in Figure 23.1." }
          ] }]
        ] }
      ],
      giang: [["An outline is a map of your website.", "Dàn ý là bản đồ của trang web."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Dựng cây dàn ý trang web (Python)", en: "Building the site outline tree (Python)" },
      khoi: [
        { p: { vi: "Gõ các liên kết theo dạng `Trang cha > Trang con`, cách nhau dấu chấm phẩy; trang đầu tiên là trang chủ. Chương trình vẽ cây, đếm số trang và báo trang nào không đi tới được từ trang chủ.", en: "Type links as `Parent > Child`, separated by semicolons; the first page is the home page. The program draws the tree, counts the pages and reports pages that cannot be reached from home." } },
        { py: "# Site outline: build a tree from \"Parent > Child\" links\nline = input(\"Links 'Parent > Child'; ... \")\nkids, pages = {}, []\nfor part in line.split(\";\"):\n    if \">\" not in part:\n        continue\n    a, b = [x.strip() for x in part.split(\">\", 1)]\n    if not a or not b:\n        continue\n    kids.setdefault(a, []).append(b)\n    for p in (a, b):\n        if p not in pages:\n            pages.append(p)\nif not pages:\n    print(\"Example: Home > North; Home > South; North > Ha Giang\")\nelse:\n    root = pages[0]\n    seen = []\n    def show(p, level):\n        print(\"  \" * level + \"- \" + p + \"  (level \" + str(level + 1) + \")\")\n        seen.append(p)\n        for k in kids.get(p, []):\n            if k not in seen:\n                show(k, level + 1)\n    show(root, 0)\n    print(\"Pages:\", len(pages))\n    lost = [p for p in pages if p not in seen]\n    if lost:\n        print(\"Not reachable from\", root + \":\", \", \".join(lost))", vao: "Home > North; Home > South; North > Ha Giang; South > Can Tho; Central > Hoi An" },
        { p: { vi: "Sửa lỗi: thêm `Home > Central` để trang miền Trung có đường từ trang chủ.", en: "Fix it: add `Home > Central` so the Central page can be reached from home." } }
      ],
      giang: [["Every page should be reachable from the home page.", "Mọi trang đều phải đi tới được từ trang chủ."]],
      lenh: [["Type your group's outline and check it.", "Gõ dàn ý của nhóm và kiểm tra."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Mĩ thuật", en: "Period 2 · Visual style" },
      tieu: { vi: "Phông chữ, kiểu chữ, cỡ chữ, màu sắc", en: "Fonts, styles, sizes and colours" },
      khoi: [
        { bang: {
          dau: [{ vi: "Yếu tố", en: "Element" }, { vi: "Gợi ý thiết kế", en: "Design tip" }],
          hang: [
            [{ vi: "Phông chữ", en: "Font" }, { vi: "Phông nghệ thuật cho tiêu đề; phông không chân cho nội dung (dễ đọc trên màn hình)", en: "A decorative font for the title; a sans-serif font for content (easy to read on screen)" }],
            [{ vi: "Kiểu chữ", en: "Style" }, { vi: "Đậm cho tiêu đề, thường cho nội dung", en: "Bold for headings, regular for content" }],
            [{ vi: "Cỡ chữ", en: "Size" }, { vi: "Lớn cho tiêu đề chính, vừa cho tiêu đề phụ, nhỏ cho nội dung", en: "Large for the main title, medium for subheadings, small for content" }],
            [{ vi: "Màu sắc", en: "Colour" }, { vi: "Tương phản nhẹ, hài hoà; pha màu ấm, lạnh và trung tính", en: "Soft contrast, balanced; mix warm, cool and neutral colours" }]
          ] } },
        { p: { vi: "Chỉ nên dùng 2–3 phông và một bảng màu hài hoà.", en: "Use only 2–3 fonts and one balanced colour palette." } }
      ],
      giang: [["Too many fonts and colours make a page look busy.", "Quá nhiều phông và màu làm trang rối mắt."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · c) Phần mềm và tư liệu", en: "Period 2 · c) Software and materials" },
      tieu: { vi: "Chọn Google Sites và chuẩn bị tư liệu", en: "Choosing Google Sites and preparing materials" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Vì sao chọn Google Sites?**", en: "**Why Google Sites?**" } },
          { ds: [
            { vi: "Miễn phí; giao diện trực quan, kéo thả.", en: "Free; visual, drag-and-drop interface." },
            { vi: "Hệ sinh thái mạnh: biểu mẫu, bảng tính, văn bản, bản đồ, video YouTube.", en: "A strong ecosystem: forms, sheets, docs, maps, YouTube videos." },
            { vi: "Dữ liệu lưu trên Google Drive; xuất bản thành trang có địa chỉ URL.", en: "Data stored on Google Drive; publish as a site with a URL." }
          ] }],
          [{ p: { vi: "**Tư liệu cần chuẩn bị**", en: "**Materials to prepare**" } },
          { ds: [
            { vi: "Logo, favicon, hình nền.", en: "Logo, favicon, background picture." },
            { vi: "Bài viết, hình minh hoạ; âm thanh, video, bản đồ; biểu mẫu góp ý.", en: "Articles, pictures; sound, video, maps; a feedback form." },
            { vi: "Tư liệu từ Internet phải được phép dùng và ghi nguồn; tên tệp không dấu (logo-vn.png), để chung một thư mục.", en: "Internet materials need permission and a source; file names without accents (logo-vn.png), all in one folder." }
          ] }]
        ] }
      ],
      giang: [["Organised files save you time later.", "Tệp được sắp xếp gọn giúp em tiết kiệm thời gian về sau."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Lỗi thường gặp – Luyện tập – Vận dụng", en: "Period 2 · Mistakes, practice and application" },
      tieu: { vi: "Tránh lỗi và luyện thêm", en: "Avoid mistakes and practise more" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Nhầm favicon với logo.", en: "Mixing up the favicon and the logo." },
            { vi: "Đặt liên hệ, bản quyền ở đầu trang.", en: "Putting contact and copyright in the header." },
            { vi: "Làm ngay khi chưa có dàn ý: thiếu trang, liên kết lộn xộn.", en: "Building without an outline: missing pages, messy links." },
            { vi: "Quá nhiều phông, màu tương phản mạnh: rối mắt.", en: "Too many fonts and harsh colours: hard to read." }
          ] }],
          [{ p: { vi: "**Luyện tập:** phân tích đầu trang, chân trang của một trang báo điện tử; phân tích thiết kế trang web du lịch quốc gia.", en: "**Practice:** analyse the header and footer of a news site; analyse the design of the national tourism website." } },
          { p: { vi: "**Vận dụng:** phân tích website của ba trường đại học; lập ý tưởng, phác thảo trang web “Những bài ca đi cùng năm tháng”; tìm hiểu Google Sites.", en: "**Application:** analyse three university websites; plan and sketch a website “Songs through the years”; explore Google Sites." } }]
        ] }
      ],
      giang: [["Website designs change, so describe the page you see today.", "Giao diện web hay thay đổi, nên nhận xét trang em đang xem."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể ba phần chính của trang web.", en: "Name the three main parts of a web page." }, dap: { vi: "Đầu trang, thân trang, chân trang.", en: "Header, body, footer." } },
          { cau: { vi: "Phông chữ nào hợp cho nội dung trên màn hình?", en: "Which font suits on-screen content?" }, chon: [{ vi: "Phông nghệ thuật", en: "A decorative font" }, { vi: "Phông không chân", en: "A sans-serif font" }, { vi: "Phông viết tay", en: "A handwriting font" }], dung: 1, dap: { vi: "Phông không chân.", en: "A sans-serif font." } },
          { cau: { vi: "Nêu ba bước chuẩn bị xây dựng trang web.", en: "List the three preparation steps." }, dap: { vi: "Định hình ý tưởng → xây dựng thiết kế → chọn phần mềm, chuẩn bị tư liệu.", en: "Shape the idea → design → choose software and prepare materials." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Hai lí do chọn Google Sites?", en: "Two reasons to choose Google Sites?" }, dap: { vi: "Miễn phí, kéo thả dễ dùng, tích hợp dịch vụ Google, lưu trên Drive.", en: "Free, easy drag and drop, Google services built in, stored on Drive." } },
          { cau: { vi: "Đặt tên tệp tư liệu thế nào?", en: "How should you name material files?" }, dap: { vi: "Không dấu, dễ nhận biết, để chung một thư mục.", en: "No accents, easy to recognise, in one folder." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "SITES", hang: [
          { dap: "SEARCH", vt: 0, goiY: { vi: "Ô tìm kiếm ở đầu trang.", en: "A box in the header to find content." } },
          { dap: "FAVICON", vt: 3, goiY: { vi: "Biểu tượng nhỏ trên thẻ trình duyệt.", en: "A small icon on the browser tab." } },
          { dap: "FOOTER", vt: 3, goiY: { vi: "Phần chân trang.", en: "The bottom part of a page." } },
          { dap: "HEADER", vt: 1, goiY: { vi: "Phần đầu trang.", en: "The top part of a page." } },
          { dap: "PURPOSE", vt: 5, goiY: { vi: "Mục đích của trang web.", en: "Why the website exists." } }
        ], loiKet: { vi: "SITES – Google Sites, phần mềm ta dùng cho dự án.", en: "SITES – Google Sites, the tool for our project." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Trang web gồm đầu trang (logo, favicon, tên, tiêu đề, điều hướng, tìm kiếm), thân trang (các khối), chân trang (bản quyền, liên hệ, mạng xã hội).", en: "A page has a header (logo, favicon, name, title, navigation, search), a body (blocks) and a footer (copyright, contact, social media)." },
          { vi: "Ba bước: định hình ý tưởng → xây dựng thiết kế (dàn ý, bố cục, mĩ thuật) → chọn phần mềm, chuẩn bị tư liệu.", en: "Three steps: shape the idea → design (outline, layout, visual style) → choose software and prepare materials." },
          { vi: "Google Sites: miễn phí, trực quan, tích hợp dịch vụ Google, xuất bản có URL.", en: "Google Sites: free, visual, Google services built in, published with a URL." }
        ] },
        { so: [
          { vi: "Hoàn thiện bản phác thảo dàn ý, bố cục của nhóm.", en: "Finish the group's outline and layout sketch." },
          { vi: "Thu thập tư liệu (logo, favicon, ảnh có ghi nguồn) vào một thư mục.", en: "Collect materials (logo, favicon, credited photos) in one folder." },
          { vi: "Chuẩn bị Bài 24. Xây dựng phần đầu trang web.", en: "Prepare for Lesson 24. Building the header." }
        ] }
      ],
      giang: [["Next time, bring your materials to build the header.", "Lần sau, mang tư liệu để làm phần đầu trang."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 24. Xây dựng phần đầu trang web.", en: "See you in Lesson 24. Building the header of a website." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Where are the contact details on most websites?", "Thông tin liên hệ thường nằm ở đâu trên trang web?", "In the footer, at the bottom."]]}, "7": {"t": [["header", "/ˈhedə/", "đầu trang"], ["navigation", "/ˌnævɪˈɡeɪʃn/", "thanh điều hướng"]]}, "8": {"t": [["body", "/ˈbɒdi/", "thân trang"], ["footer", "/ˈfʊtə/", "chân trang"]], "g": [["The body is made of blocks; each block holds one item.", "Thân trang gồm các khối; mỗi khối chứa một nội dung."]]}, "9": {"l": [["Write the purpose and the audience of your site.", "Viết mục đích và đối tượng của trang web."]], "t": [["audience", "/ˈɔːdiəns/", "đối tượng người xem"]]}, "11": {"l": [["Write T or F on your mini whiteboard.", "Viết T hoặc F lên bảng con."]]}, "12": {"q": [["How many levels does our site outline have?", "Sơ đồ trang của dự án có mấy cấp?", "Three levels."]]}, "14": {"t": [["font", "/fɒnt/", "phông chữ"]], "l": [["Choose no more than two fonts.", "Chọn không quá hai phông chữ."]]}, "15": {"g": [["Collect photos you are allowed to use and write down where they come from.", "Thu thập ảnh được phép dùng và ghi nguồn."]]}, "16": {"m": "Cho HS chỉ ra lỗi sai trên một trang web mẫu và nói bằng tiếng Anh."}, "19": {"l": [["Bring your outline and materials next lesson.", "Mang sơ đồ trang và tư liệu vào bài sau."]], "m": "Gọi HS kể tên ba phần của trang web bằng tiếng Anh và nêu một thành phần của mỗi phần."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
