/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 26. Liên kết và thanh điều hướng · Chủ đề 7. Ứng dụng tin học · 2 tiết (bài thực hành Google Sites)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai26.html (theo SGK Tin học 12 KNTT và bài giảng của thầy; hình do trang vẽ để tóm tắt).
   Tiếp tục dự án “Việt Nam – Vẻ đẹp tiềm ẩn” của Bài 23–25.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) là tôi suy ra và để trống mã năng lực số, AI;
   tên lệnh Google Sites theo trang tóm tắt, có thể khác tuỳ phiên bản; vị trí thanh điều hướng (trên/bên) để thực hành ở Bài 28.
   Hai chương trình Python tự viết, chỉ để minh hoạ: xem trước thanh điều hướng từ danh sách trang (có trang ẩn);
   kiểm tra liên kết trong trang và liên kết ngoài.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai26/. */
window.BAI_GIANG = {
  ma: "tin12-bai26",
  tieuDe: { vi: "Bài 26. Liên kết và thanh điều hướng", en: "Lesson 26. Links and the navigation bar" },
  tomTat: "../tin-hoc/tin12-bai26.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 cấu trúc cây và tạo trang con; tiết 2 thanh điều hướng và liên kết (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Phòng máy nối Internet; ti vi (hoặc máy chiếu); bài giảng song ngữ này; trang web mẫu đã có trang chủ ở Bài 25.", en: "An Internet computer room; a TV (or projector); this bilingual slideshow; the sample site with the home page from Lesson 25." },
        { vi: "Sơ đồ cây ba cấp in sẵn; phiếu từ vựng, Worksheet 26.", en: "A printed three-level site tree; the vocabulary handout, Worksheet 26." }
      ],
      hs: [
        { vi: "Tài khoản Google; trang web nhóm đã làm ở Bài 25; bài viết, ảnh cho trang vùng miền.", en: "A Google account; the group site from Lesson 25; texts and photos for the region pages." },
        { vi: "SGK Tin học 12 (Tin học ứng dụng), dàn ý của nhóm.", en: "Informatics 12 textbook (Applied Informatics), the group outline." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: HS đọc tên lệnh bằng tiếng Anh (Pages, Add subpage, Hide from navigation, Insert link, Apply), dùng mẫu câu mô tả cấu trúc trang và hướng dẫn tạo liên kết; bảng từ (slide 4), Worksheet 26. Lớp mới làm quen: Mức 2 – giao diện tiếng Việt, đối chiếu tên tiếng Anh. Lớp chuyên sâu: Mức 4 – thuyết trình sơ đồ trang web bằng tiếng Anh.", en: "Level 3: Ss read command names in English (Pages, Add subpage, Hide from navigation, Insert link, Apply) and use phrases to describe site structure and explain links; word list (slide 4), Worksheet 26. New classes: Level 2 – Vietnamese interface with English names alongside. Advanced classes: Level 4 – present the site map in English." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 26; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "link", am: "/lɪŋk/", nghia: "liên kết", cau: "Click the link to read more." },
        { tu: "subpage", am: "/ˈsʌbpeɪdʒ/", nghia: "trang con", cau: "Ban Don is a subpage of Highlands." },
        { tu: "navigation bar", am: "/ˌnævɪˈɡeɪʃn bɑː/", nghia: "thanh điều hướng", cau: "The navigation bar is at the top." },
        { tu: "drop-down menu", am: "/ˈdrɒp daʊn ˈmenjuː/", nghia: "bảng chọn thả xuống", cau: "Point at North to open the drop-down menu." },
        { tu: "hierarchy", am: "/ˈhaɪərɑːki/", nghia: "phân cấp", cau: "Our site has a three-level hierarchy." },
        { tu: "hide", am: "/haɪd/", nghia: "ẩn", cau: "Hide the page from navigation." },
        { tu: "rename", am: "/ˌriːˈneɪm/", nghia: "đổi tên", cau: "Rename the page in Properties." },
        { tu: "broken link", am: "/ˈbrəʊkən lɪŋk/", nghia: "liên kết hỏng", cau: "Test every link to find broken links." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả cấu trúc trang web", en: "Describing site structure" }, mau: ["Highlands is a subpage of the home page.", "Our site has three levels."] },
          { chucNang: { vi: "Hướng dẫn tạo liên kết", en: "Explaining how to add a link" }, mau: ["Select the text, then press Ctrl+K.", "Choose the page and click Apply."] },
          { chucNang: { vi: "Báo lỗi liên kết", en: "Reporting a link problem" }, mau: ["This link goes to a missing page.", "The address needs https at the start."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc lệnh, mô tả sơ đồ trang và kiểm tra liên kết của nhóm bạn.", en: "Ss use English to read commands, describe the site map and test another group's links." }
      },
      c4: {
        content: { vi: "Cấu trúc cây của trang web; tạo, sắp xếp, ẩn trang con; thanh điều hướng tự động; liên kết trên văn bản, hình, nút.", en: "The tree structure of a website; creating, ordering and hiding subpages; the automatic navigation bar; links on text, pictures and buttons." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả cấu trúc, hướng dẫn, báo lỗi liên kết.", en: "Use the frames in b) to describe structure, explain steps and report link problems." },
        cognition: { vi: "Phân loại nội dung thành các cấp; chọn kiểu kết nối phù hợp; kiểm tra liên kết hỏng.", en: "Sort content into levels; choose the right kind of connection; check for broken links." },
        culture: { vi: "Giới thiệu sáu vùng miền Việt Nam; trang web dễ dùng cho mọi người.", en: "Introduce the six regions of Viet Nam; make the site easy for everyone to use." }
      },
      phieu: {
        tomTat: [
          "A website has a tree structure: the home page, region pages and place pages.",
          "Create a subpage: Pages → ⋮ next to the parent page → Add subpage → name → Done.",
          "The navigation bar is built from the Pages list; subpages appear in a drop-down menu; hidden pages are not shown.",
          "Add a link: select text, an image or a button → Insert link (Ctrl+K) → choose a page or paste a URL → Apply."
        ],
        viDu: {
          de: "Add a Mu Cang Chai page under North East and a Read more link from the home page.",
          buoc: [
            "Step 1 – Pages → ⋮ next to North East → Add subpage → type Mu Cang Chai → Done.",
            "Step 2 – Open the home page, select the words Read more in the Mu Cang Chai block.",
            "Step 3 – Press Ctrl+K, choose the Mu Cang Chai page, click Apply; test it in Preview."
          ]
        },
        cau: [
          { loai: "chon", de: "Which command makes a page one level below another page?", chon: ["+ New page", "Add subpage", "Duplicate page", "Set as homepage"], dung: 1, dap: "B. Add subpage." },
          { loai: "ghep", de: "Match each job with its command.", cap: [["Keep a page but remove it from the menu", "Hide from navigation"], ["Change the page name and URL path", "Properties"], ["Copy a whole page", "Duplicate page"], ["Make a word open another page", "Insert link"]], dap: "1 – a; 2 – b; 3 – c; 4 – d." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Deleting a parent page also deletes its subpages.", dung: true }, { en: "You must type the navigation bar yourself.", dung: false }, { en: "A link can be put on a picture.", dung: true }, { en: "www.example.com and https://www.example.com always work the same in a link.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "A site has 1 home page, 6 region pages and 2 place pages in each region. How many pages are there?", dap: "1 + 6 + 6 × 2 = 19 pages." },
          { loai: "giaiThich", de: "Explain in English why you should hide a page instead of deleting it.", dap: "Deleting removes the page and its subpages and breaks links; hiding keeps the page so links still work." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 26; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Vẽ được cấu trúc cây ba cấp của trang web nhóm.", en: "Draws the three-level tree of the group site." },
          { vi: "Tạo, sắp xếp, ẩn được trang con; thanh điều hướng hiển thị đúng.", en: "Creates, orders and hides subpages; the navigation bar is correct." },
          { vi: "Tạo được liên kết “Đọc tiếp” tới trang con và kiểm tra được liên kết.", en: "Adds a Read more link to a subpage and tests the links." }
        ],
        ngonNgu: [
          { vi: "Mô tả cấu trúc trang web bằng tiếng Anh.", en: "Describes the site structure in English." },
          { vi: "Hướng dẫn bạn tạo liên kết bằng tiếng Anh.", en: "Explains in English how to add a link." }
        ],
        exit: [
          { vi: "Phân biệt + Trang mới và Thêm trang con.", en: "What is the difference between + New page and Add subpage?" },
          { vi: "Kể ba đối tượng có thể gắn liên kết.", en: "Name three objects that can hold a link." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: bài viết quá dài trên trang chủ", en: "Warm-up: a text too long for the home page" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy cần trang con và liên kết.", en: "Know the objectives; meet the key words; see why we need subpages and links." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; tình huống bài viết dài; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the long-text problem; the matching game." },
        sanPham: { vi: "Cách giải quyết tình huống; kết quả ghép thẻ.", en: "A solution to the problem; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu tình huống (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), presents the problem (slide 5) and explains the matching game (slide 6).", noi: [["The Mu Cang Chai text is too long. What can we do?", "Bài Mù Cang Chải quá dài. Ta làm gì?"]] },
          thucHien: { vi: "Cặp đôi thảo luận; chơi ghép thẻ.", en: "Pairs discuss; they play the matching game.", noi: [["Keep a short summary and add a Read more link.", "Giữ đoạn tóm tắt và thêm liên kết Đọc tiếp."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["We can make a new page for Mu Cang Chai.", "Ta làm một trang riêng cho Mù Cang Chải."]] },
          ketLuan: { vi: "GV chốt và giới thiệu cấu trúc cây.", en: "T sums up and introduces the tree structure.", noi: [["Let's plan the pages as a tree.", "Cùng lập các trang theo hình cây."]] }
        } },
      { ten: { vi: "Cấu trúc cây và tạo trang con", en: "The tree structure and subpages" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Mô tả cấu trúc cây ba cấp; tạo, sắp xếp, ẩn trang con.", en: "Describe a three-level tree; create, order and hide subpages." },
        noiDung: { vi: "Bảng ba cấp, Hình 26.1; hai cách kết nối; Nhiệm vụ 1, bảng chọn ⋮, Hình 26.2; chương trình xem trước thanh điều hướng.", en: "The three-level table, Figure 26.1; two kinds of connection; Task 1, the ⋮ menu, Figure 26.2; the navigation preview program." },
        sanPham: { vi: "Trang web nhóm có các trang vùng miền và trang địa danh.", en: "A group site with region pages and place pages." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng cấu trúc cây (slide 7), hai cách kết nối (slide 8), làm mẫu tạo trang con (slide 9), chạy chương trình (slide 10).", en: "T explains the tree (slide 7) and the two connections (slide 8), demonstrates subpages (slide 9) and runs the program (slide 10).", noi: [["Highlands is the parent page; Ban Don is its subpage.", "Tây Nguyên là trang mẹ; Bản Đôn là trang con."]] },
          thucHien: { vi: "HS tạo trang vùng miền và trang địa danh trên trang của nhóm.", en: "Ss create region pages and place pages on their group site.", noi: [["I'm adding a subpage under North East.", "Em đang thêm trang con dưới Tây Bắc – Đông Bắc."]] },
          baoCao: { vi: "Vài nhóm chiếu danh sách trang; cả lớp chơi Đúng/Sai (slide 11).", en: "Some groups show their page lists; the class plays true/false (slide 11).", noi: [["Our site has three levels.", "Trang nhóm em có ba cấp."]] },
          ketLuan: { vi: "GV chốt, nhắc ẩn thay vì xoá.", en: "T sums up and reminds Ss to hide, not delete.", noi: [["Hide a page if you might need it later.", "Ẩn trang nếu sau này còn cần."]] }
        } },
      { ten: { vi: "Thanh điều hướng và liên kết", en: "The navigation bar and links" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Giải thích thanh điều hướng tự động; tạo liên kết trên văn bản, hình, nút; kiểm tra liên kết.", en: "Explain the automatic navigation bar; add links on text, pictures and buttons; test links." },
        noiDung: { vi: "Thanh điều hướng, Hình 26.3; chương trình kiểm tra liên kết; Nhiệm vụ 2; lỗi thường gặp; luyện tập, vận dụng.", en: "The navigation bar, Figure 26.3; the link checker program; Task 2; common mistakes; practice and application." },
        sanPham: { vi: "Trang web có thanh điều hướng đúng và liên kết “Đọc tiếp” hoạt động, đã xuất bản lại.", en: "A site with a correct navigation bar and working Read more links, published again." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng thanh điều hướng (slide 12), chạy chương trình (slide 13), làm mẫu liên kết (slide 14), lỗi (slide 15).", en: "T explains the navigation bar (slide 12), runs the program (slide 13), demonstrates links (slide 14) and shows mistakes (slide 15).", noi: [["Select the words, press Ctrl+K and choose the page.", "Chọn chữ, nhấn Ctrl+K rồi chọn trang."]] },
          thucHien: { vi: "HS tạo liên kết “Đọc tiếp”, một nút liên kết, kiểm tra bằng Xem trước, xuất bản lại.", en: "Ss add Read more links and a button link, test them in Preview and publish again.", noi: [["This link goes to the Ban Don page.", "Liên kết này tới trang Bản Đôn."]] },
          baoCao: { vi: "Nhóm đổi URL, kiểm tra liên kết của nhóm bạn.", en: "Groups swap URLs and test each other's links.", noi: [["This link goes to a missing page.", "Liên kết này tới trang không có."]] },
          ketLuan: { vi: "GV nhận xét, giao luyện tập, vận dụng (slide 16).", en: "T comments and sets practice and application (slide 16).", noi: [["Test every link after you rename a page.", "Kiểm tra mọi liên kết sau khi đổi tên trang."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ MENU.", en: "A 6-box game; the MENU crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá MENU.", en: "Mystery box answers; the keyword MENU." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; hoàn thiện các trang; chuẩn bị Bài 27.", en: "Key points; finishing the pages; preparing for Lesson 27." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 27 (slide 20).", en: "T comments and asks Ss to prepare Lesson 27 (slide 20).", noi: [["Next lesson we add a form to the site.", "Bài sau ta thêm biểu mẫu vào trang."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 7. Ứng dụng tin học", en: "Topic 7. Applied informatics" },
      tieu: { vi: "Bài 26. Liên kết và thanh điều hướng", en: "Lesson 26. Links and the navigation bar" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Dự án: “Việt Nam – Vẻ đẹp tiềm ẩn” · Google Sites · 2 tiết", en: "Project: “Viet Nam – Hidden beauty” · Google Sites · 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Today our site grows from one page to many.", "Chào cả lớp. Hôm nay trang web của ta có thêm nhiều trang."],
        ["Links and the menu help visitors move between pages.", "Liên kết và thanh điều hướng giúp người xem đi giữa các trang."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Mô tả cấu trúc cây (phân cấp) của một trang web.", en: "Describe the tree (hierarchy) structure of a website." },
          { vi: "Tạo, sắp xếp, đổi tên, ẩn trang và trang con trong Google Sites.", en: "Create, order, rename and hide pages and subpages in Google Sites." },
          { vi: "Hiểu thanh điều hướng được tạo tự động từ danh sách trang.", en: "Understand that the navigation bar is built from the page list." },
          { vi: "Tạo liên kết trên văn bản, hình ảnh, nút tới trang khác hoặc URL.", en: "Add links on text, pictures and buttons to other pages or URLs." }
        ] }
      ],
      giang: [["By the end, visitors can move around your whole site.", "Cuối bài, người xem đi được khắp trang web của em."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Tổ chức nội dung số theo cấp; tạo, kiểm tra liên kết; làm trang web dễ dùng.", en: "Organise digital content by level; create and test links; make a site easy to use." }],
            [{ vi: "AI", en: "AI" }, "—", { vi: "Có thể nhờ AI gợi ý sơ đồ trang; em tự quyết định và kiểm tra lại.", en: "You may ask AI to suggest a site map; you decide and check it yourself." }]
          ] } }
      ],
      giang: [["A clear structure matters more than many pages.", "Cấu trúc rõ ràng quan trọng hơn có nhiều trang."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["link", "/lɪŋk/", "liên kết"],
            ["subpage", "/ˈsʌbpeɪdʒ/", "trang con"],
            ["navigation bar", "/ˌnævɪˈɡeɪʃn bɑː/", "thanh điều hướng"],
            ["drop-down menu", "/ˈdrɒp daʊn ˈmenjuː/", "bảng chọn thả xuống"],
            ["hierarchy", "/ˈhaɪərɑːki/", "phân cấp"],
            ["hide", "/haɪd/", "ẩn"],
            ["rename", "/ˌriːˈneɪm/", "đổi tên"],
            ["broken link", "/ˈbrəʊkən lɪŋk/", "liên kết hỏng"]
          ] } }
      ],
      tu: [["navigation bar", "/ˌnævɪˈɡeɪʃn bɑː/", "thanh điều hướng"], ["hierarchy", "/ˈhaɪərɑːki/", "phân cấp"]],
      giang: [["Navigation means finding your way around.", "Điều hướng nghĩa là tìm đường đi."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Bài giới thiệu Mù Cang Chải quá dài", en: "The Mu Cang Chai text is too long" },
      khoi: [
        { cot: [
          [{ p: { vi: "Nhóm của Lan viết bài giới thiệu Mù Cang Chải rất dài, nếu đặt cả vào trang chủ thì trang chủ dài và rối. Làm sao vẫn giới thiệu đầy đủ mà trang chủ gọn gàng?", en: "Lan's group wrote a very long text about Mu Cang Chai. On the home page it would make the page long and messy. How can they keep the full text and a tidy home page?" } }],
          [{ hoi: { cau: { vi: "Cách nào phù hợp nhất?", en: "Which way is best?" }, chon: [{ vi: "Thu nhỏ cỡ chữ để vừa trang chủ", en: "Make the font tiny to fit" }, { vi: "Giữ đoạn tóm tắt, thêm liên kết “Đọc tiếp” tới trang con", en: "Keep a short summary and add a Read more link to a subpage" }, { vi: "Bỏ bớt nội dung", en: "Cut most of the text" }], dung: 1, giai: { vi: "Trang chủ chỉ giữ đoạn tóm tắt; bài đầy đủ đặt ở trang con Mù Cang Chải, nối bằng liên kết “Đọc tiếp”.", en: "The home page keeps a summary; the full text goes on a Mu Cang Chai subpage, joined by a Read more link." } } }]
        ] }
      ],
      giang: [["Newspapers do this: a short summary, then Read more.", "Báo điện tử làm như vậy: tóm tắt ngắn, rồi Đọc tiếp."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["Thêm trang con", "tạo trang thấp hơn một cấp"],
          ["+ Trang mới", "tạo trang cùng cấp"],
          ["Ẩn khỏi thanh điều hướng", "giữ trang nhưng không hiện trên menu"],
          ["Thuộc tính", "đổi tên, đường dẫn URL của trang"],
          ["Chèn đường liên kết", "Ctrl+K, nối chữ tới trang khác"],
          ["Thanh điều hướng", "menu tự động từ danh sách trang"]
        ] } }
      ],
      giang: [["Match each command with what it does.", "Ghép mỗi lệnh với công dụng."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Cấu trúc cây của trang web", en: "Period 1 · 1. The tree structure of a website" },
      tieu: { vi: "Trang chủ – vùng miền – địa danh", en: "Home page – regions – places" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Cấp", en: "Level" }, { vi: "Trang", en: "Pages" }],
            hang: [
              [{ vi: "Cấp 1", en: "Level 1" }, { vi: "Trang chủ", en: "Home page" }],
              [{ vi: "Cấp 2", en: "Level 2" }, { vi: "Sáu vùng: Tây Bắc – Đông Bắc; Đồng bằng – Trung du Bắc Bộ; Duyên hải miền Trung; Tây Nguyên; Đông Nam Bộ; Tây Nam Bộ", en: "Six regions: North West – North East; Northern Delta and Midlands; Central Coast; Central Highlands; South East; Mekong Delta" }],
              [{ vi: "Cấp 3", en: "Level 3" }, { vi: "Mù Cang Chải, Thung Nham, Hội An, Bản Đôn, Củ Chi, Đồng Tháp Mười", en: "Mu Cang Chai, Thung Nham, Hoi An, Ban Don, Cu Chi, Dong Thap Muoi" }]
            ] } }],
          [{ hinh: "tin12-bai26/tin12-h26-1.svg", alt: "Cấu trúc cây ba cấp của trang web Việt Nam – Vẻ đẹp tiềm ẩn", chu: { vi: "Hình 26.1. Cấu trúc cây của trang web", en: "Figure 26.1. The tree structure of the website" } },
          { p: { vi: "Mỗi trang cấp dưới là **trang con** của trang cấp trên.", en: "Each lower page is a **subpage** of the page above it." } }]
        ] }
      ],
      giang: [["Like a family tree: the home page is at the top.", "Giống cây gia phả: trang chủ ở trên cùng."]],
      hoiGV: [["Which level is Hoi An on?", "Hội An ở cấp mấy?", "Cấp 3, là trang con của Duyên hải miền Trung."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Hai cách kết nối các trang", en: "Period 1 · Two ways to connect pages" },
      tieu: { vi: "Thanh điều hướng và liên kết trong nội dung", en: "The navigation bar and links in the content" },
      khoi: [
        { bang: {
          dau: [{ vi: "Cách kết nối", en: "Connection" }, { vi: "Đặc điểm", en: "Features" }, { vi: "Ví dụ", en: "Example" }],
          hang: [
            [{ vi: "Thanh điều hướng", en: "Navigation bar" }, { vi: "Google Sites tự tạo từ danh sách trang; có mặt ở mọi trang", en: "Built automatically from the page list; on every page" }, { vi: "Menu: Trang chủ | Tây Nguyên ▾ | ...", en: "Menu: Home | Highlands ▾ | ..." }],
            [{ vi: "Liên kết trong nội dung", en: "Links in the content" }, { vi: "Em tự gắn vào chữ, hình hoặc nút; tới trang bất kì hoặc trang web khác", en: "You add them to text, pictures or buttons; to any page or another website" }, { vi: "Chữ “Đọc tiếp” tới trang Bản Đôn", en: "The words Read more open the Ban Don page" }]
          ] } },
        { p: { vi: "Thanh điều hướng đi theo cấu trúc cây; liên kết cho phép “nhảy” thẳng tới trang cần xem.", en: "The navigation bar follows the tree; links let visitors jump straight to the page they need." } }
      ],
      giang: [["The menu is the map; links are shortcuts.", "Thanh điều hướng là bản đồ; liên kết là đường tắt."]],
      lenh: [["Find both kinds of connection on a news website.", "Tìm cả hai cách kết nối trên một trang báo điện tử."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Nhiệm vụ 1: Tạo trang con", en: "Period 1 · 2. Task 1: Creating subpages" },
      tieu: { vi: "Tạo, sắp xếp và quản lí các trang", en: "Creating, ordering and managing pages" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Mở bảng chọn **Trang** ở bên phải.", en: "Open the **Pages** tab on the right." },
            { vi: "Đưa chuột vào trang mẹ, nháy **⋮** → **Thêm trang con**.", en: "Hover over the parent page, click **⋮** → **Add subpage**." },
            { vi: "Gõ tên trang (ví dụ Mù Cang Chải) → **Xong**.", en: "Type the page name (for example Mu Cang Chai) → **Done**." },
            { vi: "Kéo thả trong danh sách để đổi thứ tự hoặc đưa trang vào làm trang con.", en: "Drag pages in the list to reorder them or nest them as subpages." }
          ] },
          { p: { vi: "Nút **+** → Trang mới tạo trang **cùng cấp** với trang chủ.", en: "The **+** button → New page makes a page on the **same level** as the home page." } }],
          [{ hinh: "tin12-bai26/tin12-h26-2.svg", alt: "Bảng chọn Trang và các lệnh của nút ba chấm", chu: { vi: "Hình 26.2. Bảng chọn Trang và các lệnh của ⋮", en: "Figure 26.2. The Pages tab and the ⋮ commands" } },
          { bang: {
            dau: [{ vi: "Lệnh của ⋮", en: "⋮ command" }, { vi: "Công dụng", en: "Use" }],
            hang: [
              [{ vi: "Đặt làm trang chủ", en: "Set as homepage" }, { vi: "Đổi trang chủ", en: "Change the home page" }],
              [{ vi: "Nhân bản trang", en: "Duplicate page" }, { vi: "Sao chép cả trang", en: "Copy the whole page" }],
              [{ vi: "Thuộc tính", en: "Properties" }, { vi: "Đổi tên, đường dẫn URL", en: "Rename, change the URL path" }],
              [{ vi: "Ẩn khỏi thanh điều hướng", en: "Hide from navigation" }, { vi: "Giữ trang, không hiện trên menu", en: "Keep the page, not shown in the menu" }],
              [{ vi: "Xoá", en: "Delete" }, { vi: "Xoá trang và cả các trang con", en: "Delete the page and its subpages" }]
            ] } }]
        ] }
      ],
      giang: [["Add subpage is in the three-dot menu, not the plus button.", "Thêm trang con nằm trong nút ba chấm, không phải nút cộng."]],
      lenh: [["Create the six region pages and one place page.", "Tạo sáu trang vùng miền và một trang địa danh."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Xem trước thanh điều hướng (Python)", en: "Preview the navigation bar (Python)" },
      khoi: [
        { p: { vi: "Gõ danh sách trang theo thứ tự, cách nhau dấu chấm phẩy; mỗi dấu `-` ở đầu là xuống một cấp, dấu `*` ở cuối là trang ẩn. Chương trình in thanh điều hướng như Google Sites: trang cấp 2 có trang con thì có dấu `v` (bảng chọn thả xuống), trang ẩn không hiện.", en: "Type the pages in order, separated by semicolons; each `-` at the start means one level down and `*` at the end means hidden. The program prints the navigation bar like Google Sites: a page with subpages gets `v` (a drop-down menu) and hidden pages are not shown." } },
        { py: "# Navigation bar from the page list: \"-\" = one level down, \"*\" = hidden\nline = input(\"Pages in order ('-' for each level, '*' hidden); ... \")\ntops, hidden = [], []\nfor part in line.split(\";\"):\n    raw = part.strip()\n    if not raw:\n        continue\n    level = len(raw) - len(raw.lstrip(\"-\"))\n    name = raw.lstrip(\"-\").strip()\n    is_hidden = name.endswith(\"*\")\n    name = name.rstrip(\"*\").strip()\n    if is_hidden:\n        hidden.append(name)\n        continue\n    if level <= 1:\n        tops.append([name, []])\n    elif tops:\n        tops[-1][1].append((\"  \" * (level - 2)) + name)\nitems = []\nfor name, kids in tops:\n    items.append(name + (\" v\" if kids else \"\"))\nprint(\"Navigation bar: | \" + \" | \".join(items) + \" |\")\nfor name, kids in tops:\n    if kids:\n        print(\"  \" + name + \" drop-down:\", \", \".join(k.strip() for k in kids))\nif hidden:\n    print(\"Hidden (open only by a link):\", \", \".join(hidden))", vao: "Home; -North East; --Mu Cang Chai; -Central Coast; --Hoi An; --My Son*; -Highlands; --Ban Don; -Contact" },
        { p: { vi: "Thử đổi thứ tự các trang hoặc bỏ dấu `*` rồi chạy lại.", en: "Try reordering the pages or removing a `*`, then run it again." } }
      ],
      giang: [["The menu follows the order in the Pages list.", "Thanh điều hướng theo đúng thứ tự trong danh sách trang."]],
      lenh: [["Type your group's page list and check the menu.", "Gõ danh sách trang của nhóm và kiểm tra thanh điều hướng."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Nút + → Trang mới tạo trang con của trang đang chọn.", en: "The + button → New page makes a subpage of the selected page.", dung: false, giai: { vi: "Nút + tạo trang cùng cấp; trang con tạo bằng ⋮ → Thêm trang con.", en: "The + button makes a page on the same level; subpages come from ⋮ → Add subpage." } },
          { vi: "Xoá trang mẹ thì các trang con cũng bị xoá.", en: "Deleting a parent page also deletes its subpages.", dung: true },
          { vi: "Trang bị ẩn vẫn mở được bằng liên kết.", en: "A hidden page can still be opened by a link.", dung: true },
          { vi: "Muốn đổi tên trang thì phải xoá rồi tạo lại.", en: "To rename a page you must delete it and make it again.", dung: false, giai: { vi: "Dùng ⋮ → Thuộc tính để đổi tên.", en: "Use ⋮ → Properties to rename it." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Thanh điều hướng", en: "Period 2 · 3. The navigation bar" },
      tieu: { vi: "Menu tự động của trang web", en: "The site's automatic menu" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Google Sites **tự tạo** thanh điều hướng từ danh sách trang.", en: "Google Sites **builds** the navigation bar from the page list." },
            { vi: "Trang có trang con hiện dấu **▾**: trỏ chuột vào để mở bảng chọn thả xuống.", en: "A page with subpages shows **▾**: point at it to open a drop-down menu." },
            { vi: "Thứ tự trên menu theo thứ tự trong bảng chọn Trang; kéo thả để đổi.", en: "The menu order follows the Pages list; drag to change it." },
            { vi: "Trang ẩn không hiện trên menu nhưng vẫn mở được bằng liên kết.", en: "Hidden pages are not in the menu but links can still open them." },
            { vi: "Vị trí thanh (trên cùng hoặc bên cạnh) đổi trong **Cài đặt → Điều hướng** – thực hành ở Bài 28.", en: "Its position (top or side) is set in **Settings → Navigation** – practised in Lesson 28." }
          ] }],
          [{ hinh: "tin12-bai26/tin12-h26-3.svg", alt: "Thanh điều hướng có bảng chọn thả xuống", chu: { vi: "Hình 26.3. Thanh điều hướng có bảng chọn thả xuống", en: "Figure 26.3. A navigation bar with a drop-down menu" } }]
        ] }
      ],
      giang: [["You never type the menu; you organise the pages.", "Em không gõ menu; em sắp xếp các trang."]],
      hoiGV: [["The My Son page is ready but not finished. What should you do?", "Trang Mỹ Sơn đã tạo nhưng chưa xong. Nên làm gì?", "Ẩn khỏi thanh điều hướng đến khi hoàn thành."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Kiểm tra liên kết (Python)", en: "Checking links (Python)" },
      khoi: [
        { p: { vi: "Gõ tên các trang, dấu `|`, rồi các liên kết dạng `chữ->đích`, cách nhau dấu phẩy. Chương trình báo liên kết tới trang không có và địa chỉ trang web ngoài thiếu `https://`.", en: "Type the page names, a `|`, then the links as `text->target`, separated by commas. The program reports links to missing pages and outside addresses without `https://`." } },
        { py: "# Check links: inside links must point to an existing page,\n# outside links must start with https://\nline = input(\"Pages | link text->target, ... \")\nif \"|\" not in line:\n    print(\"Example: Home, Ban Don | Read more->Ban Don, Tourism->https://example.com\")\nelse:\n    left, right = line.split(\"|\", 1)\n    pages = [p.strip().lower() for p in left.split(\",\") if p.strip()]\n    bad = 0\n    for link in right.split(\",\"):\n        if \"->\" not in link:\n            continue\n        text, target = [x.strip() for x in link.split(\"->\", 1)]\n        t = target.lower()\n        if t.startswith(\"https://\"):\n            print(\"OK  \", text, \"-> outside site\", target)\n        elif \".\" in t and \" \" not in t:\n            print(\"FIX \", text, \"-> add https:// to\", target)\n            bad += 1\n        elif t in pages:\n            print(\"OK  \", text, \"-> page\", target)\n        else:\n            print(\"FIX \", text, \"-> no page called\", target)\n            bad += 1\n    print(\"Links to fix:\", bad)", vao: "Home, Highlands, Ban Don | Read more->Ban Don, Explore->Highlands, Tourism->www.example.com, More->Hoi An, Map->https://maps.example.com" },
        { p: { vi: "Sửa hai liên kết bị báo rồi chạy lại cho tới khi không còn lỗi.", en: "Fix the two reported links and run it again until nothing is left to fix." } }
      ],
      giang: [["A broken link makes visitors leave your site.", "Liên kết hỏng khiến người xem rời trang."]],
      lenh: [["List your group's links and check them.", "Liệt kê liên kết của nhóm và kiểm tra."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 4. Nhiệm vụ 2: Tạo liên kết", en: "Period 2 · 4. Task 2: Adding links" },
      tieu: { vi: "Liên kết “Đọc tiếp” tới trang con", en: "A Read more link to a subpage" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Ở khối Mù Cang Chải trên trang chủ, gõ và chọn chữ **Đọc tiếp**.", en: "In the Mu Cang Chai block on the home page, type and select **Read more**." },
            { vi: "Nháy **Chèn đường liên kết** (hoặc Ctrl+K).", en: "Click **Insert link** (or Ctrl+K)." },
            { vi: "Chọn trang Mù Cang Chải, hoặc dán URL đầy đủ của trang web khác.", en: "Choose the Mu Cang Chai page, or paste the full URL of another website." },
            { vi: "Nháy **Áp dụng**; kiểm tra trong **Xem trước**.", en: "Click **Apply**; test it in **Preview**." }
          ] }],
          [{ bang: {
            dau: [{ vi: "Gắn liên kết vào", en: "Link on" }, { vi: "Cách làm", en: "How" }],
            hang: [
              [{ vi: "Văn bản", en: "Text" }, { vi: "Chọn chữ → Ctrl+K", en: "Select the text → Ctrl+K" }],
              [{ vi: "Hình ảnh", en: "A picture" }, { vi: "Chọn hình → biểu tượng liên kết trên thanh công cụ", en: "Select it → the link icon on its toolbar" }],
              [{ vi: "Nút", en: "A button" }, { vi: "Chèn → Nút; nhập Tên và Liên kết", en: "Insert → Button; type the Name and Link" }],
              [{ vi: "Sửa, gỡ liên kết", en: "Edit or remove" }, { vi: "Nháy vào liên kết → bút chì hoặc Xoá đường liên kết", en: "Click the link → pencil or Remove link" }]
            ] } }]
        ] }
      ],
      giang: [["Ctrl+K works in Google Docs and Sites too.", "Ctrl+K cũng dùng được trong Google Tài liệu và Sites."]],
      lenh: [["Add a Read more link and a button to a region page.", "Thêm liên kết Đọc tiếp và một nút tới trang vùng miền."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Lỗi thường gặp", en: "Period 2 · Common mistakes" },
      tieu: { vi: "Lỗi thường gặp và cách khắc phục", en: "Common mistakes and fixes" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lỗi", en: "Mistake" }, { vi: "Cách khắc phục", en: "Fix" }],
          hang: [
            [{ vi: "Dùng + Trang mới nên trang không nằm dưới trang mẹ", en: "Using + New page, so the page is not under its parent" }, { vi: "Kéo thả vào trang mẹ hoặc dùng Thêm trang con", en: "Drag it onto the parent or use Add subpage" }],
            [{ vi: "URL ngoài thiếu https:// hoặc gõ sai", en: "An outside URL without https:// or with a typo" }, { vi: "Sao chép nguyên địa chỉ từ thanh địa chỉ trình duyệt", en: "Copy the whole address from the browser's address bar" }],
            [{ vi: "Xoá trang mẹ làm mất cả trang con", en: "Deleting a parent page removes its subpages too" }, { vi: "Dùng Ẩn khỏi thanh điều hướng nếu chỉ muốn ẩn", en: "Use Hide from navigation if you only want to hide it" }],
            [{ vi: "Đổi tên, xoá trang làm liên kết hỏng", en: "Renaming or deleting a page breaks links" }, { vi: "Kiểm tra lại mọi liên kết trong Xem trước", en: "Test every link again in Preview" }]
          ] } }
      ],
      giang: [["Always click your own links before you publish.", "Luôn tự nháy thử liên kết trước khi xuất bản."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Thêm trang và làm đề tài của em", en: "More pages and your own topic" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:** tạo trang con Tây Nguyên và trang con Bản Đôn của Tây Nguyên; ở khối Bản Đôn trên trang chủ, thêm liên kết “Đọc tiếp” tới trang Bản Đôn. Kiểm tra thanh điều hướng có bảng chọn thả xuống.", en: "**Practice:** create a Highlands page and a Ban Don subpage under it; in the Ban Don block on the home page, add a Read more link to the Ban Don page. Check that the navigation bar shows a drop-down menu." } }],
          [{ p: { vi: "**Vận dụng:** với đề tài “Những bài ca đi cùng năm tháng”, tạo ba trang Ca khúc, Nhạc sĩ, Ca sĩ; thêm trang con cho một ca khúc tiêu biểu và liên kết từ trang chủ tới trang đó.", en: "**Application:** for “Songs through the years”, create three pages: Songs, Composers, Singers; add a subpage for one famous song and link to it from the home page." } }]
        ] }
      ],
      giang: [["Draw the tree on paper first, then build it.", "Vẽ cây trên giấy trước, rồi mới dựng."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Trang web “Việt Nam – Vẻ đẹp tiềm ẩn” có mấy cấp? Kể tên.", en: "How many levels does the Viet Nam site have? Name them." }, dap: { vi: "Ba cấp: trang chủ; vùng miền; địa danh.", en: "Three: home page; regions; places." } },
          { cau: { vi: "Tạo trang con bằng lệnh nào?", en: "Which command makes a subpage?" }, chon: [{ vi: "+ Trang mới", en: "+ New page" }, { vi: "⋮ → Thêm trang con", en: "⋮ → Add subpage" }, { vi: "Chèn → Nút", en: "Insert → Button" }], dung: 1, dap: { vi: "⋮ → Thêm trang con.", en: "⋮ → Add subpage." } },
          { cau: { vi: "Phím tắt chèn đường liên kết?", en: "The shortcut for Insert link?" }, dap: { vi: "Ctrl+K.", en: "Ctrl+K." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Trang chưa làm xong, muốn tạm không hiện trên menu?", en: "A page is not finished. How do you keep it off the menu?" }, dap: { vi: "⋮ → Ẩn khỏi thanh điều hướng.", en: "⋮ → Hide from navigation." } },
          { cau: { vi: "Kể ba đối tượng có thể gắn liên kết.", en: "Name three objects that can hold a link." }, dap: { vi: "Văn bản, hình ảnh, nút.", en: "Text, a picture, a button." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "MENU", hang: [
          { dap: "HOME", vt: 2, goiY: { vi: "Trang cấp 1 của trang web.", en: "The level-1 page of a site." } },
          { dap: "DELETE", vt: 1, goiY: { vi: "Lệnh xoá trang và cả trang con.", en: "Removes a page and its subpages." } },
          { dap: "BUTTON", vt: 5, goiY: { vi: "Chèn → … có Tên và Liên kết.", en: "Insert → … with a Name and a Link." } },
          { dap: "URL", vt: 0, goiY: { vi: "Địa chỉ trang web, nên có https://.", en: "A web address; it should start with https://." } }
        ], loiKet: { vi: "MENU – thanh điều hướng là menu của trang web.", en: "MENU – the navigation bar is the site's menu." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Trang web có cấu trúc cây: trang chủ – trang cấp 2 – trang cấp 3; trang cấp dưới là trang con.", en: "A website is a tree: home page – level 2 – level 3; a lower page is a subpage." },
          { vi: "Trang: ⋮ → Thêm trang con; kéo thả để sắp xếp; Ẩn khỏi thanh điều hướng thay vì xoá; thanh điều hướng tự tạo.", en: "Pages: ⋮ → Add subpage; drag to order; Hide from navigation instead of deleting; the menu builds itself." },
          { vi: "Liên kết: chọn chữ, hình hoặc nút → Ctrl+K → chọn trang hoặc dán URL → Áp dụng; kiểm tra trong Xem trước.", en: "Links: select text, a picture or a button → Ctrl+K → choose a page or paste a URL → Apply; test in Preview." }
        ] },
        { so: [
          { vi: "Hoàn thiện sáu trang vùng miền, mỗi vùng ít nhất một trang địa danh có liên kết “Đọc tiếp”.", en: "Finish the six region pages, each with at least one place page and a Read more link." },
          { vi: "Làm bài Vận dụng “Những bài ca đi cùng năm tháng”.", en: "Do the application “Songs through the years”." },
          { vi: "Chuẩn bị Bài 27. Biểu mẫu trên trang web.", en: "Prepare for Lesson 27. Forms on a website." }
        ] }
      ],
      giang: [["Your site now has many pages. Next, visitors can write back.", "Trang web giờ đã nhiều trang. Tiếp theo, người xem có thể gửi ý kiến."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 27. Biểu mẫu trên trang web.", en: "See you in Lesson 27. Forms on a website." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["The text is too long for the home page. What can we do?", "Bài viết quá dài cho trang chủ. Làm thế nào?", "Put a short intro on the home page and the full text on a subpage."]]}, "7": {"t": [["hierarchy", "/ˈhaɪərɑːki/", "cấu trúc phân cấp"], ["subpage", "/ˈsʌbpeɪdʒ/", "trang con"]]}, "8": {"t": [["navigation bar", "/ˌnævɪˈɡeɪʃn bɑː/", "thanh điều hướng"], ["link", "/lɪŋk/", "liên kết"]]}, "9": {"l": [["Open the Pages tab on the right.", "Mở thẻ Pages ở bên phải."]], "g": [["Use Add subpage so the new page sits under its parent.", "Dùng Add subpage để trang mới nằm dưới trang cha."]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]]}, "12": {"g": [["Google Sites builds the menu from the page list automatically.", "Google Sites tự tạo menu từ danh sách trang."]]}, "13": {"q": [["What is a broken link?", "Liên kết hỏng là gì?", "A link that points to a page that does not exist."]]}, "14": {"l": [["Select Read more, then click Insert link.", "Chọn chữ Read more rồi nhấn Insert link."]]}, "15": {"t": [["hide from navigation", "/haɪd frəm ˌnævɪˈɡeɪʃn/", "ẩn khỏi thanh điều hướng"]]}, "19": {"m": "Cho HS vẽ nhanh cây trang web của nhóm và đọc tên các cấp bằng tiếng Anh: home page, level 2, level 3."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
