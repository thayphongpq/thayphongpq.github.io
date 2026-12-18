/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 25. Xây dựng phần thân và chân trang web · Chủ đề 7. Ứng dụng tin học · 2 tiết (bài thực hành Google Sites)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai25.html (theo SGK Tin học 12 KNTT và bài giảng của thầy; hình do trang vẽ để tóm tắt).
   Tiếp tục dự án “Việt Nam – Vẻ đẹp tiềm ẩn” của Bài 23, 24.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) là tôi suy ra và để trống mã năng lực số, AI;
   tên lệnh Google Sites theo trang tóm tắt, có thể khác tuỳ phiên bản; khối "Bố cục" trên giao diện mới nằm riêng, SGK gộp vào nhóm 2.
   Hai chương trình Python tự viết, chỉ để minh hoạ: ước tính thời gian tải ảnh và gợi ý chiều rộng nhỏ hơn
   (giả định dung lượng tỉ lệ với diện tích ảnh, chỉ là ước tính); lập kế hoạch các khối phần thân trang chủ.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai25/. */
window.BAI_GIANG = {
  ma: "tin12-bai25",
  tieuDe: { vi: "Bài 25. Xây dựng phần thân và chân trang web", en: "Lesson 25. Building the body and footer of a website" },
  tomTat: "../tin-hoc/tin12-bai25.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 bảng chọn Chèn, cấu trúc và nội dung các khối; tiết 2 chỉnh sửa khối, chân trang (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Phòng máy nối Internet; ti vi (hoặc máy chiếu); bài giảng song ngữ này; trang web mẫu đã làm phần đầu trang ở Bài 24.", en: "An Internet computer room; a TV (or projector); this bilingual slideshow; the sample site with the header from Lesson 24." },
        { vi: "Thư mục ảnh mẫu đã thu nhỏ, được phép dùng; phiếu từ vựng, Worksheet 25.", en: "A folder of resized, licensed sample photos; the vocabulary handout, Worksheet 25." }
      ],
      hs: [
        { vi: "Tài khoản Google; trang web nhóm đã làm ở Bài 24; ảnh và bài viết ngắn đã chuẩn bị.", en: "A Google account; the group site from Lesson 24; prepared photos and short texts." },
        { vi: "SGK Tin học 12 (Tin học ứng dụng), dàn ý của nhóm.", en: "Informatics 12 textbook (Applied Informatics), the group outline." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: HS đọc tên lệnh bằng tiếng Anh (Insert, Text box, Embed, Layouts, Duplicate section, Add footer), dùng mẫu câu mô tả bố cục khối và hướng dẫn thao tác; bảng từ (slide 4), Worksheet 25. Lớp mới làm quen: Mức 2 – giao diện tiếng Việt, đối chiếu tên tiếng Anh. Lớp chuyên sâu: Mức 4 – viết lời giới thiệu các khối bằng tiếng Anh.", en: "Level 3: Ss read command names in English (Insert, Text box, Embed, Layouts, Duplicate section, Add footer) and use phrases to describe block layouts and give instructions; word list (slide 4), Worksheet 25. New classes: Level 2 – Vietnamese interface with English names alongside. Advanced classes: Level 4 – write the block introductions in English." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 25; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "insert", am: "/ɪnˈsɜːt/", nghia: "chèn", cau: "Open the Insert tab on the right." },
        { tu: "section", am: "/ˈsekʃn/", nghia: "phần, khối", cau: "Each section runs across the whole page." },
        { tu: "layout", am: "/ˈleɪaʊt/", nghia: "bố cục", cau: "Choose a layout with a picture and text." },
        { tu: "embed", am: "/ɪmˈbed/", nghia: "nhúng", cau: "Embed a weather widget with its code." },
        { tu: "placeholder", am: "/ˈpleɪshəʊldə/", nghia: "ô giữ chỗ", cau: "Click + on the image placeholder." },
        { tu: "resize", am: "/ˌriːˈsaɪz/", nghia: "thay đổi kích thước", cau: "Drag the corner to resize the map." },
        { tu: "duplicate", am: "/ˈdjuːplɪkeɪt/", nghia: "nhân bản", cau: "Duplicate the section to make the Hoi An block." },
        { tu: "copyright", am: "/ˈkɒpiraɪt/", nghia: "bản quyền", cau: "Put the copyright notice in the footer." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả bố cục khối", en: "Describing a block layout" }, mau: ["Block 2 has a picture on the left and text on the right.", "The footer shows our contact details."] },
          { chucNang: { vi: "Hướng dẫn thao tác", en: "Giving instructions" }, mau: ["Click Insert, then Map.", "Drag the six dots to move the section."] },
          { chucNang: { vi: "Giới thiệu một địa danh", en: "Introducing a place" }, mau: ["Mu Cang Chai is famous for its rice terraces.", "The best time to visit is September."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc lệnh, hướng dẫn bạn và viết một câu giới thiệu tiếng Anh cho mỗi địa danh.", en: "Ss use English to read commands, guide partners and write one English sentence for each place." }
      },
      c4: {
        content: { vi: "Ba nhóm lệnh của bảng chọn Chèn; thiết lập khối, thêm văn bản, hình, bản đồ, video, nhúng; chỉnh sửa đối tượng và khối; tạo chân trang dùng chung.", en: "The three groups of Insert commands; setting up sections, adding text, pictures, maps, videos, embeds; editing objects and sections; a shared footer." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả bố cục, hướng dẫn, giới thiệu địa danh.", en: "Use the frames in b) to describe layouts, give instructions and introduce places." },
        cognition: { vi: "Lập cấu trúc trước, nội dung sau; chọn tư liệu phù hợp dàn ý; tối ưu dung lượng ảnh.", en: "Structure first, content second; choose materials that fit the outline; keep picture sizes small." },
        culture: { vi: "Giới thiệu cảnh đẹp vùng miền; ghi nguồn tư liệu; dùng ảnh được phép.", en: "Introduce beautiful places in each region; cite sources; use licensed pictures." }
      },
      phieu: {
        tomTat: [
          "The Insert tab has three groups: basic objects (Text box, Images, Embed, Drive), content blocks (layouts, buttons, dividers, carousels) and Google apps (YouTube, Calendar, Map, Docs, Slides, Sheets, Forms, Charts).",
          "The body is made of sections: build the structure first, then add content.",
          "Objects can be resized, moved, copied and deleted; sections can be moved, recoloured, duplicated and deleted.",
          "Add footer at the bottom of the page: contact and copyright; the footer is shared by all pages."
        ],
        viDu: {
          de: "Build the home page body: a welcome block and a Mu Cang Chai block.",
          buoc: [
            "Step 1 – Insert → Text box for block 1; type the heading and the welcome paragraph.",
            "Step 2 – Insert a picture-and-text layout for block 2; upload the photo, type the heading and intro.",
            "Step 3 – Duplicate section to make a Hoi An block; then Add footer with contact and copyright."
          ]
        },
        cau: [
          { loai: "chon", de: "Which command adds a Google Map to the page?", chon: ["Text box", "Insert → Map", "Duplicate section", "Add footer"], dung: 1, dap: "B. Insert → Map." },
          { loai: "ghep", de: "Match each job with its command.", cap: [["Put a weather widget from another site", "Embed"], ["Copy a whole block", "Duplicate section"], ["Add contact details to every page", "Add footer"], ["Show a video", "YouTube"]], dap: "1 – a; 2 – b; 3 – c; 4 – d." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "The footer must be typed again on every page.", dung: false }, { en: "You can drag the six dots to move a section.", dung: true }, { en: "Uploading 20 MB photos makes the page load faster.", dung: false }, { en: "Ctrl+Z undoes a wrong drag and drop.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "A 4 MB photo loads on a 5 Mbit/s connection. About how many seconds does it take?", dap: "4 × 8 / 5 = 6.4 seconds." },
          { loai: "giaiThich", de: "Explain in English why you should use Add footer instead of a text box at the bottom of the home page.", dap: "The footer is shared by all pages, so the contact details appear everywhere; a text box stays only on the home page." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 25; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được ba nhóm lệnh của bảng chọn Chèn.", en: "States the three groups of Insert commands." },
          { vi: "Tạo được phần thân hai khối có văn bản, hình ảnh; chỉnh sửa được đối tượng, khối.", en: "Builds a two-section body with text and pictures; edits objects and sections." },
          { vi: "Tạo được chân trang có liên hệ, bản quyền.", en: "Creates a footer with contact and copyright." }
        ],
        ngonNgu: [
          { vi: "Mô tả bố cục một khối bằng tiếng Anh.", en: "Describes a block layout in English." },
          { vi: "Viết một câu tiếng Anh giới thiệu một địa danh.", en: "Writes one English sentence about a place." }
        ],
        exit: [
          { vi: "Kể ba lệnh trong nhóm tư liệu từ ứng dụng Google.", en: "Name three commands in the Google apps group." },
          { vi: "Cách nhanh nhất để làm thêm khối cùng bố cục?", en: "The quickest way to add a block with the same layout?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: phần thân và chân trang chủ nên có gì?", en: "Warm-up: what should the home page body and footer hold?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; dự kiến nội dung phần thân, chân trang.", en: "Know the objectives; meet the key words; plan the body and footer." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Ý tưởng các khối; kết quả ghép thẻ.", en: "Ideas for the blocks; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What should the home page body show?", "Phần thân trang chủ nên có gì?"]] },
          thucHien: { vi: "Cặp đôi thảo luận theo dàn ý Bài 23; chơi ghép thẻ.", en: "Pairs discuss using the Lesson 23 outline; they play the matching game.", noi: [["A welcome text and some famous places.", "Lời chào và vài địa danh nổi tiếng."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["The footer has our contact details.", "Chân trang có thông tin liên hệ."]] },
          ketLuan: { vi: "GV chốt và mở bảng chọn Chèn.", en: "T sums up and opens the Insert tab.", noi: [["Let's look at the Insert tab.", "Cùng xem bảng chọn Chèn."]] }
        } },
      { ten: { vi: "Bảng chọn Chèn và các khối phần thân", en: "The Insert tab and body sections" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nêu ba nhóm lệnh; thiết lập hai khối; thêm văn bản, hình, tư liệu.", en: "State the three command groups; set up two sections; add text, pictures and media." },
        noiDung: { vi: "Bảng ba nhóm lệnh, Hình 25.1; thiết lập khối; thêm nội dung; chương trình kiểm tra ảnh.", en: "The command table, Figure 25.1; setting up sections; adding content; the picture checker program." },
        sanPham: { vi: "Phần thân trang chủ có khối 1 và khối 2.", en: "A home page body with blocks 1 and 2." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng ba nhóm lệnh (slide 7), làm mẫu thiết lập khối (slide 8), thêm nội dung (slide 9), chạy chương trình (slide 10).", en: "T explains the three groups (slide 7), demonstrates sections (slide 8) and adding content (slide 9) and runs the program (slide 10).", noi: [["First build the structure, then add the content.", "Dựng cấu trúc trước, thêm nội dung sau."]] },
          thucHien: { vi: "HS làm khối 1, khối 2 trên trang của nhóm.", en: "Ss build blocks 1 and 2 on their group site.", noi: [["I'm uploading the Mu Cang Chai photo.", "Em đang tải ảnh Mù Cang Chải lên."]] },
          baoCao: { vi: "Vài nhóm chiếu kết quả; cả lớp chơi Đúng/Sai (slide 11).", en: "Some groups show their work; the class plays true/false (slide 11).", noi: [["Block 2 has a picture on the left.", "Khối 2 có ảnh bên trái."]] },
          ketLuan: { vi: "GV chốt, nhắc thu nhỏ ảnh.", en: "T sums up and reminds Ss to resize photos.", noi: [["Small photos load faster.", "Ảnh nhỏ tải nhanh hơn."]] }
        } },
      { ten: { vi: "Chỉnh sửa khối và tạo chân trang", en: "Editing sections and adding the footer" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Chỉnh sửa đối tượng, khối; nhân bản khối; tạo chân trang dùng chung.", en: "Edit objects and sections; duplicate sections; add a shared footer." },
        noiDung: { vi: "Bảng thao tác chỉnh sửa; chương trình lập kế hoạch khối; chân trang, Hình 25.2; lỗi thường gặp; luyện tập, vận dụng.", en: "The editing table; the block planner program; the footer, Figure 25.2; common mistakes; practice and application." },
        sanPham: { vi: "Trang chủ có nhiều khối đồng đều và chân trang, đã xuất bản lại.", en: "A home page with matching blocks and a footer, published again." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu chỉnh sửa (slide 12), chạy chương trình (slide 13), chân trang (slide 14), lỗi (slide 15).", en: "T demonstrates editing (slide 12), runs the program (slide 13) and shows the footer (slide 14) and mistakes (slide 15).", noi: [["Duplicate the section, then change the photo.", "Nhân bản khối rồi thay ảnh."]] },
          thucHien: { vi: "HS nhân bản khối cho các vùng khác, thêm chân trang, xuất bản lại.", en: "Ss duplicate blocks for other places, add the footer and publish again.", noi: [["Our footer has the copyright notice.", "Chân trang nhóm em có dòng bản quyền."]] },
          baoCao: { vi: "Nhóm gửi URL, các nhóm xem và góp ý.", en: "Groups share URLs; others view and comment.", noi: [["The blocks look neat and even.", "Các khối đều và gọn."]] },
          ketLuan: { vi: "GV nhận xét, giao luyện tập, vận dụng (slide 16).", en: "T comments and sets practice and application (slide 16).", noi: [["Publish again so visitors see the changes.", "Xuất bản lại để người xem thấy thay đổi."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ EMBED.", en: "A 6-box game; the EMBED crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá EMBED.", en: "Mystery box answers; the keyword EMBED." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; hoàn thiện trang chủ; chuẩn bị Bài 26.", en: "Key points; finishing the home page; preparing for Lesson 26." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 26 (slide 20).", en: "T comments and asks Ss to prepare Lesson 26 (slide 20).", noi: [["Next lesson we add more pages and links.", "Bài sau ta thêm trang và liên kết."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 7. Ứng dụng tin học", en: "Topic 7. Applied informatics" },
      tieu: { vi: "Bài 25. Xây dựng phần thân và chân trang web", en: "Lesson 25. Building the body and footer of a website" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Dự án: “Việt Nam – Vẻ đẹp tiềm ẩn” · Google Sites · 2 tiết", en: "Project: “Viet Nam – Hidden beauty” · Google Sites · 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Today we fill the home page with content.", "Chào cả lớp. Hôm nay ta đưa nội dung vào trang chủ."],
        ["We work section by section, like building with blocks.", "Ta làm từng khối, như xếp các viên gạch."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết các nhóm lệnh của bảng chọn Chèn trong Google Sites.", en: "Know the command groups of the Insert tab in Google Sites." },
          { vi: "Thiết lập cấu trúc phần thân gồm các khối; thêm văn bản, hình ảnh, tư liệu nhúng.", en: "Set up the body as sections; add text, pictures and embedded media." },
          { vi: "Chỉnh sửa đối tượng: thay đổi kích thước, di chuyển, sao chép, xoá.", en: "Edit objects: resize, move, copy and delete." },
          { vi: "Tạo chân trang với thông tin liên hệ, bản quyền.", en: "Create a footer with contact and copyright information." }
        ] }
      ],
      giang: [["By the end, your home page will be complete.", "Cuối bài, trang chủ của em sẽ hoàn chỉnh."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Tích hợp nội dung số từ nhiều nguồn; tối ưu ảnh; ghi nguồn, tôn trọng bản quyền.", en: "Combine digital content from many sources; optimise pictures; cite sources and respect copyright." }],
            [{ vi: "AI", en: "AI" }, "—", { vi: "Có thể nhờ AI rút gọn đoạn giới thiệu; em kiểm tra lại thông tin địa danh.", en: "You may ask AI to shorten an intro; check the facts about each place yourself." }]
          ] } }
      ],
      giang: [["Always check facts that AI writes about places.", "Luôn kiểm tra thông tin địa danh do AI viết."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["insert", "/ɪnˈsɜːt/", "chèn"],
            ["section", "/ˈsekʃn/", "phần, khối"],
            ["layout", "/ˈleɪaʊt/", "bố cục"],
            ["embed", "/ɪmˈbed/", "nhúng"],
            ["placeholder", "/ˈpleɪshəʊldə/", "ô giữ chỗ"],
            ["resize", "/ˌriːˈsaɪz/", "thay đổi kích thước"],
            ["duplicate", "/ˈdjuːplɪkeɪt/", "nhân bản"],
            ["copyright", "/ˈkɒpiraɪt/", "bản quyền"]
          ] } }
      ],
      tu: [["embed", "/ɪmˈbed/", "nhúng"], ["placeholder", "/ˈpleɪshəʊldə/", "ô giữ chỗ"]],
      giang: [["Look for these words in the Insert tab.", "Tìm các từ này trong bảng chọn Chèn."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Phần thân và chân trang chủ nên có những gì?", en: "What should the home page body and footer hold?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Ở Bài 24 em đã có phần đầu trang chủ (tên trang, logo, favicon, ảnh nền, tiêu đề). Phần thân và chân trang chủ nên có gì? Em có tự làm được bằng Google Sites không?", en: "In Lesson 24 you built the home page header (name, logo, favicon, background, title). What should the body and footer hold? Can you build them in Google Sites?" } }],
          [{ hoi: { cau: { vi: "Thông tin liên hệ của nhóm nên đặt ở đâu?", en: "Where should the group's contact details go?" }, chon: [{ vi: "Khối đầu tiên của thân trang", en: "The first body block" }, { vi: "Chân trang", en: "The footer" }, { vi: "Tiêu đề trang", en: "The page title" }], dung: 1, giai: { vi: "Thân trang: lời giới thiệu chung và các khối vùng miền có ảnh, có thể thêm bản đồ, video; chân trang: liên hệ, bản quyền, mạng xã hội.", en: "Body: a welcome text and region blocks with photos, maybe maps or videos; footer: contact, copyright, social media." } } }]
        ] }
      ],
      giang: [["Your outline from Lesson 23 tells you what to put here.", "Dàn ý ở Bài 23 cho em biết cần đưa gì vào đây."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["Hộp văn bản", "tiêu đề, đoạn văn"],
          ["Nhúng", "nội dung từ trang khác theo URL hoặc mã nhúng"],
          ["Bố cục", "khung khối dựng sẵn (ảnh – chữ, nhiều cột)"],
          ["Bản đồ", "vị trí địa danh trên Google Maps"],
          ["Nhân bản phần", "tạo khối giống hệt bên dưới"],
          ["Thêm chân trang", "liên hệ, bản quyền dùng chung"]
        ] } }
      ],
      giang: [["Match each command with what it does.", "Ghép mỗi lệnh với công dụng."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Bảng chọn Chèn", en: "Period 1 · 1. The Insert tab" },
      tieu: { vi: "Ba nhóm lệnh của bảng chọn Chèn", en: "The three groups of Insert commands" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Nhóm", en: "Group" }, { vi: "Các lệnh", en: "Commands" }],
            hang: [
              [{ vi: "1. Đối tượng cơ bản", en: "1. Basic objects" }, { vi: "Hộp văn bản, Hình ảnh, Nhúng, Drive", en: "Text box, Images, Embed, Drive" }],
              [{ vi: "2. Thành phần nội dung", en: "2. Content blocks" }, { vi: "Bố cục dựng sẵn; nhóm thu gọn, mục lục, băng chuyền ảnh, nút, đường phân cách, phần giữ chỗ", en: "Ready layouts; collapsible group, table of contents, image carousel, button, divider, placeholder" }],
              [{ vi: "3. Ứng dụng Google", en: "3. Google apps" }, { vi: "YouTube, Lịch, Bản đồ, Tài liệu, Trang trình bày, Trang tính, Biểu mẫu, Biểu đồ", en: "YouTube, Calendar, Map, Docs, Slides, Sheets, Forms, Charts" }]
            ] } },
          { p: { vi: "**Nhúng** đưa nội dung của ứng dụng Internet khác vào trang theo URL hoặc mã nhúng (thời tiết, âm nhạc...).", en: "**Embed** brings content from another Internet app by URL or embed code (weather, music...)." } }],
          [{ hinh: "tin12-bai25/tin12-h25-1.svg", alt: "Ba nhóm lệnh của bảng chọn Chèn trong Google Sites", chu: { vi: "Hình 25.1. Ba nhóm lệnh của bảng chọn Chèn", en: "Figure 25.1. The three groups of Insert commands" } },
          { p: { vi: "Giao diện mới ghi các ô bố cục là “Bố cục”, nằm trên danh sách thành phần.", en: "The newer interface labels the layout tiles “Layouts”, above the content list." } }]
        ] }
      ],
      giang: [["Group three connects your site to other Google apps.", "Nhóm ba kết nối trang của em với các ứng dụng Google khác."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Phần thân trang · a) Cấu trúc", en: "Period 1 · 2. The body · a) Structure" },
      tieu: { vi: "Thiết lập hai khối cho trang chủ", en: "Setting up two sections on the home page" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Nhiệm vụ 1.** Khối 1: lời giới thiệu chung (tiêu đề, đoạn văn). Khối 2: một vùng đất tiêu biểu, ảnh bên trái, chữ bên phải. Mỗi khối là một **phần (section)** chạy hết chiều ngang trang.", en: "**Task 1.** Block 1: a welcome (heading, paragraph). Block 2: one special place, picture left, text right. Each block is a **section** running across the whole page." } }],
          [{ so: [
            { vi: "Mở trang web ở Bài 24, chọn trang chủ, nháy bảng chọn **Chèn**.", en: "Open the Lesson 24 site, choose the home page and click **Insert**." },
            { vi: "Nháy **Hộp văn bản**: một phần mới xuất hiện dưới đầu trang – khối 1.", en: "Click **Text box**: a new section appears under the header – block 1." },
            { vi: "Trong nhóm bố cục, chọn bố cục **một ảnh + một khối chữ** – khối 2 được thêm dưới khối 1.", en: "In the layouts, choose **one picture + one text block** – block 2 is added under block 1." }
          ] },
          { p: { vi: "Có thể kéo thả ô bố cục vào đúng vị trí muốn đặt.", en: "You can also drag a layout tile to the exact place you want." } }]
        ] }
      ],
      giang: [["Build the empty frame first, like a house before furniture.", "Dựng khung trống trước, như xây nhà trước khi kê đồ."]],
      lenh: [["Add a text box and a picture-and-text layout.", "Thêm một hộp văn bản và một bố cục ảnh – chữ."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · b) Thêm nội dung cho các khối", en: "Period 1 · b) Adding content to the sections" },
      tieu: { vi: "Văn bản, hình ảnh và tư liệu khác", en: "Text, pictures and other media" },
      khoi: [
        { ds: [
          { vi: "**Khối 1:** nháy hộp văn bản, gõ tiêu đề “Việt Nam – Đất nước, con người” và đoạn giới thiệu; thanh định dạng: kiểu đoạn, đậm, nghiêng, gạch chân, màu, căn lề, danh sách, liên kết.", en: "**Block 1:** click the text box and type the heading and intro; the toolbar has paragraph style, bold, italic, underline, colour, alignment, lists and links." },
          { vi: "**Khối 2:** nháy **+** trên ô giữ chỗ hình → **Tải lên** ảnh ruộng bậc thang Mù Cang Chải; gõ tiêu đề và đoạn giới thiệu ngắn ở ô chữ bên cạnh.", en: "**Block 2:** click **+** on the image placeholder → **Upload** the Mu Cang Chai terraces photo; type a heading and a short intro in the text box beside it." },
          { vi: "**Tư liệu khác:** **Chèn → Bản đồ** (tìm địa danh); **Chèn → YouTube** (tìm hoặc dán liên kết); **Chèn → Nhúng** (dán URL hoặc mã nhúng).", en: "**Other media:** **Insert → Map** (search for the place); **Insert → YouTube** (search or paste a link); **Insert → Embed** (paste a URL or embed code)." }
        ] }
      ],
      giang: [["Keep the home page intro short. Details go on the region pages.", "Lời giới thiệu ở trang chủ nên ngắn. Chi tiết để ở trang vùng miền."]],
      lenh: [["Upload one photo and write two sentences.", "Tải một ảnh và viết hai câu."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Ảnh có quá nặng không? (Python)", en: "Is the picture too heavy? (Python)" },
      khoi: [
        { p: { vi: "Gõ từng ảnh theo dạng `tên chiều-rộng-px dung-lượng-MB`, cách nhau dấu phẩy. Chương trình ước tính thời gian tải với mạng di động chậm (5 Mbit/s) và gợi ý chiều rộng nhỏ hơn cho ảnh trên 1 MB.", en: "Type each picture as `name width_px size_MB`, separated by commas. The program estimates the load time on a slow mobile connection (5 Mbit/s) and suggests a smaller width for pictures over 1 MB." } },
        { py: "# Picture size check before uploading: load time and a smaller width\nimport math\nSPEED = 5  # megabits per second, a slow mobile connection\nline = input(\"Pictures 'name width_px size_MB', comma-separated: \")\ntotal = 0\nfor item in line.split(\",\"):\n    w = item.split()\n    if len(w) < 3:\n        continue\n    try:\n        width, size = int(w[-2]), float(w[-1])\n    except ValueError:\n        print(\"Skipped\", item.strip(), \"- width and size must be numbers\")\n        continue\n    name = \" \".join(w[:-2])\n    total += size\n    sec = size * 8 / SPEED\n    print(name + \":\", size, \"MB, about\", round(sec, 1), \"s to load at\", SPEED, \"Mbit/s\")\n    if size > 1:\n        new_w = int(width * math.sqrt(0.5 / size) // 10 * 10)\n        print(\"   Too big: resize to about\", new_w, \"px wide (aim for under 0.5 MB)\")\nprint(\"Total:\", round(total, 1), \"MB, about\", round(total * 8 / SPEED, 1), \"s for the whole page\")", vao: "Mu Cang Chai 4000 6.4, Hoi An 1600 0.4, Ban Don 3000 2.5" },
        { p: { vi: "Con số chỉ là ước tính; hãy thu nhỏ ảnh trước khi tải lên.", en: "The numbers are only estimates; resize your photos before uploading." } }
      ],
      giang: [["A phone camera photo can be several megabytes.", "Ảnh chụp bằng điện thoại có thể nặng vài megabyte."]],
      lenh: [["Check the sizes of your group's photos.", "Kiểm tra dung lượng ảnh của nhóm."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Video YouTube được chèn bằng nhóm tư liệu từ ứng dụng Google.", en: "YouTube videos are inserted from the Google apps group.", dung: true },
          { vi: "Mỗi khối chỉ chứa được một đối tượng.", en: "Each section can hold only one object.", dung: false, giai: { vi: "Một khối có thể chứa nhiều đối tượng (ảnh, chữ...).", en: "A section can hold several objects (pictures, text...)." } },
          { vi: "Nhúng dùng URL hoặc mã nhúng.", en: "Embed uses a URL or embed code.", dung: true },
          { vi: "Nên thêm nội dung trước rồi mới nghĩ cấu trúc khối.", en: "You should add content first and plan sections later.", dung: false, giai: { vi: "Lập cấu trúc trước, nội dung sau.", en: "Structure first, content second." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · c) Chỉnh sửa đối tượng và khối", en: "Period 2 · c) Editing objects and sections" },
      tieu: { vi: "Thay đổi kích thước, di chuyển, nhân bản", en: "Resizing, moving, duplicating" },
      khoi: [
        { bang: {
          dau: [{ vi: "Muốn", en: "To" }, { vi: "Thao tác", en: "Do this" }],
          hang: [
            [{ vi: "Đổi kích thước đối tượng", en: "Resize an object" }, { vi: "Chọn đối tượng, kéo nút tròn ở cạnh, góc", en: "Select it and drag the round handles" }],
            [{ vi: "Di chuyển đối tượng", en: "Move an object" }, { vi: "Kéo thả; đường lưới giúp căn thẳng", en: "Drag and drop; grid lines help align" }],
            [{ vi: "Sao chép, xoá đối tượng", en: "Copy or delete an object" }, { vi: "Ctrl+C, Ctrl+V; thùng rác hoặc Delete", en: "Ctrl+C, Ctrl+V; the bin icon or Delete" }],
            [{ vi: "Di chuyển cả khối", en: "Move a section" }, { vi: "Kéo biểu tượng sáu chấm ở mép trái", en: "Drag the six dots on the left edge" }],
            [{ vi: "Đổi nền khối", en: "Change a section background" }, { vi: "Nền phần: Bình thường, Nhấn mạnh 1, 2, Hình ảnh", en: "Section background: Normal, Emphasis 1, 2, Image" }],
            [{ vi: "Nhân bản, xoá khối", en: "Duplicate or delete a section" }, { vi: "Nhân bản phần; Xoá phần", en: "Duplicate section; Delete section" }]
          ] } },
        { p: { vi: "Nhân bản khối 2 để làm nhanh khối Hội An, Bản Đôn, Đồng Tháp Mười với cùng bố cục.", en: "Duplicate block 2 to make Hoi An, Ban Don and Dong Thap Muoi blocks quickly with the same layout." } }
      ],
      giang: [["Duplicate once, then just change the photo and text.", "Nhân bản một lần, rồi chỉ việc thay ảnh và chữ."]],
      hoiGV: [["How do you put a map of Hoi An on the page?", "Làm sao chèn bản đồ Hội An vào trang?", "Chèn → Bản đồ, tìm “Hội An”; hoặc Nhúng mã từ Google Maps."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Lập kế hoạch các khối phần thân (Python)", en: "Planning the body sections (Python)" },
      khoi: [
        { p: { vi: "Gõ từng địa danh theo dạng `Tên | lời giới thiệu ngắn`, cách nhau dấu chấm phẩy. Chương trình xếp mỗi địa danh vào một khối cùng bố cục, đếm số từ và nhắc khi đoạn quá dài hoặc quá ngắn cho trang chủ.", en: "Type each place as `Name | short intro`, separated by semicolons. The program puts each place in a block with the same layout, counts the words and warns when an intro is too long or too short for the home page." } },
        { py: "# Plan the body: one block per place, same layout (picture left, text right)\nline = input(\"Place | short intro; ... \")\nn = 1\nprint(\"Block 1: text box - welcome and purpose of the site\")\nfor part in line.split(\";\"):\n    if \"|\" not in part:\n        continue\n    place, intro = [x.strip() for x in part.split(\"|\", 1)]\n    if not place:\n        continue\n    n += 1\n    words = len(intro.split())\n    print(\"Block \" + str(n) + \": [picture of \" + place + \"] | \" + place + \" - \" + str(words) + \" words\")\n    if words > 40:\n        print(\"   Too long for the home page: keep about 40 words, put details on the region page\")\n    elif words < 8:\n        print(\"   Very short: add one more sentence\")\nprint(\"Footer: contact, copyright, sources (shared by every page)\")\nprint(\"Tip: build block 2 once, then use Duplicate section for the others.\")", vao: "Mu Cang Chai | Rice terraces turn gold in September and shine with water in May.; Hoi An | Old town.; Dong Thap Muoi | Lotus fields" },
        { p: { vi: "Sửa các đoạn ngắn thành hai câu rồi chạy lại.", en: "Expand the short intros to two sentences and run it again." } }
      ],
      giang: [["About forty words is enough for a home page block.", "Khoảng bốn mươi từ là đủ cho một khối trang chủ."]],
      lenh: [["Write the intros for your places in English.", "Viết lời giới thiệu các địa danh bằng tiếng Anh."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Xây dựng chân trang", en: "Period 2 · 3. Building the footer" },
      tieu: { vi: "Thêm chân trang dùng chung", en: "Adding a shared footer" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Kéo xuống cuối trang, đưa chuột vào vùng dưới phần cuối cùng: nút **Thêm chân trang** hiện ra.", en: "Scroll to the bottom and hover below the last section: **Add footer** appears." },
            { vi: "Nháy **Thêm chân trang**: một hộp văn bản chân trang xuất hiện.", en: "Click **Add footer**: a footer text box appears." },
            { vi: "Gõ: tên trang, nhóm thực hiện, email liên hệ của nhóm, dòng bản quyền và nguồn ảnh; chữ nhỏ, căn giữa; có thể thêm liên kết mạng xã hội.", en: "Type: the site name, the group, the group's contact email, a copyright line and photo sources; small text, centred; links to social media if you like." }
          ] }],
          [{ hinh: "tin12-bai25/tin12-h25-2.svg", alt: "Phần thân hai khối và chân trang của trang chủ", chu: { vi: "Hình 25.2. Phần thân hai khối và chân trang", en: "Figure 25.2. A two-section body and the footer" } },
          { p: { vi: "Chân trang dùng chung cho mọi trang; có thể ẩn ở từng trang. Thẻ **Giao diện** đổi màu, phông cho cả trang.", en: "The footer is shared by every page and can be hidden on single pages. The **Themes** tab changes colours and fonts for the whole site." } }]
        ] }
      ],
      giang: [["Use a group email, not your personal phone number.", "Dùng email của nhóm, không ghi số điện thoại cá nhân."]],
      lenh: [["Add the footer and publish again.", "Thêm chân trang và xuất bản lại."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Lỗi thường gặp", en: "Period 2 · Common mistakes" },
      tieu: { vi: "Lỗi thường gặp và cách khắc phục", en: "Common mistakes and fixes" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lỗi", en: "Mistake" }, { vi: "Cách khắc phục", en: "Fix" }],
          hang: [
            [{ vi: "Chèn ảnh vài chục MB: trang tải chậm", en: "Huge photos: the page loads slowly" }, { vi: "Thu nhỏ ảnh trước khi tải lên", en: "Resize photos before uploading" }],
            [{ vi: "Lấy ảnh, video trên mạng không ghi nguồn, không được phép", en: "Web photos or videos with no source or permission" }, { vi: "Dùng tư liệu tự chụp hoặc được phép; ghi nguồn", en: "Use your own or licensed media; cite the source" }],
            [{ vi: "Thả nhầm đối tượng sang khối khác", en: "Dropping an object into the wrong section" }, { vi: "Ctrl+Z hoặc nút Hoàn tác", en: "Ctrl+Z or the Undo button" }],
            [{ vi: "Gõ liên hệ vào hộp văn bản cuối trang chủ", en: "Typing contact details in a text box on the home page" }, { vi: "Dùng Thêm chân trang để mọi trang đều có", en: "Use Add footer so every page has them" }],
            [{ vi: "Quên xuất bản lại", en: "Forgetting to publish again" }, { vi: "Nháy Xuất bản sau mỗi lần sửa", en: "Click Publish after every edit" }]
          ] } }
      ],
      giang: [["Undo is your best friend when dragging objects.", "Hoàn tác là người bạn tốt nhất khi kéo thả."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Thêm tư liệu và làm đề tài của em", en: "More media and your own topic" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:** chèn thêm tư liệu từ ứng dụng Google vào trang chủ: một video YouTube về cảnh đẹp Việt Nam, một trang tính (ví dụ lễ hội theo vùng miền), một lịch sự kiện văn hoá. Chỉ đưa tư liệu hợp dàn ý; chi tiết để ở trang vùng miền (Bài 26).", en: "**Practice:** add Google app media to the home page: a YouTube video about Viet Nam, a sheet (for example festivals by region) and a cultural events calendar. Add only what fits the outline; details go on the region pages (Lesson 26)." } }],
          [{ p: { vi: "**Vận dụng:** làm phần thân và chân trang chủ cho đề tài “Những bài ca đi cùng năm tháng”: khối 1 giới thiệu mục đích; khối ảnh – chữ giới thiệu một ca khúc tiêu biểu; chân trang có liên hệ, bản quyền, nguồn tư liệu.", en: "**Application:** build the body and footer for “Songs through the years”: block 1 states the purpose; a picture-and-text block introduces one famous song; the footer has contact, copyright and sources." } }]
        ] }
      ],
      giang: [["Choose media that tells your story, not just decoration.", "Chọn tư liệu kể được câu chuyện, không chỉ để trang trí."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể ba nhóm lệnh của bảng chọn Chèn.", en: "Name the three groups of Insert commands." }, dap: { vi: "Đối tượng cơ bản; thành phần nội dung; tư liệu từ ứng dụng Google.", en: "Basic objects; content blocks; Google apps." } },
          { cau: { vi: "Làm khối Hội An cùng bố cục khối Mù Cang Chải nhanh nhất bằng cách nào?", en: "Quickest way to make a Hoi An block like the Mu Cang Chai one?" }, chon: [{ vi: "Làm lại từ đầu", en: "Start again" }, { vi: "Nhân bản phần rồi sửa nội dung", en: "Duplicate section, then edit" }, { vi: "Thêm chân trang", en: "Add footer" }], dung: 1, dap: { vi: "Nhân bản phần rồi thay ảnh, sửa chữ.", en: "Duplicate section, then change the photo and text." } },
          { cau: { vi: "Di chuyển cả một khối bằng cách nào?", en: "How do you move a whole section?" }, dap: { vi: "Kéo biểu tượng sáu chấm ở mép trái.", en: "Drag the six dots on the left edge." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Vì sao dùng Thêm chân trang?", en: "Why use Add footer?" }, dap: { vi: "Chân trang dùng chung, mọi trang đều có thông tin liên hệ, bản quyền.", en: "The footer is shared, so every page shows contact and copyright." } },
          { cau: { vi: "Thả nhầm đối tượng, sửa thế nào?", en: "You dropped an object in the wrong place. Fix?" }, dap: { vi: "Ctrl+Z hoặc nút Hoàn tác.", en: "Ctrl+Z or the Undo button." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "EMBED", hang: [
          { dap: "DELETE", vt: 1, goiY: { vi: "Xoá đối tượng.", en: "Remove an object." } },
          { dap: "MAP", vt: 0, goiY: { vi: "Chèn vị trí địa danh.", en: "Insert a place's location." } },
          { dap: "BUTTON", vt: 0, goiY: { vi: "Thành phần để người xem nháy vào.", en: "A content block visitors click." } },
          { dap: "FOOTER", vt: 4, goiY: { vi: "Phần chân trang dùng chung.", en: "The shared bottom part." } },
          { dap: "DRIVE", vt: 0, goiY: { vi: "Chèn tệp lưu trên Google …", en: "Insert a file stored on Google …" } }
        ], loiKet: { vi: "EMBED – nhúng nội dung từ trang khác.", en: "EMBED – bring in content from another site." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Bảng chọn Chèn: đối tượng cơ bản; thành phần nội dung; tư liệu từ ứng dụng Google.", en: "Insert tab: basic objects; content blocks; Google apps." },
          { vi: "Phần thân gồm nhiều khối: dựng cấu trúc trước, nội dung sau; đối tượng và khối đều chỉnh sửa, nhân bản được.", en: "The body is made of sections: structure first, content second; objects and sections can be edited and duplicated." },
          { vi: "Chân trang: cuối trang → Thêm chân trang; dùng chung cho mọi trang; sửa xong xuất bản lại.", en: "Footer: bottom of the page → Add footer; shared by all pages; publish again after editing." }
        ] },
        { so: [
          { vi: "Hoàn thiện trang chủ với ít nhất ba khối địa danh và chân trang.", en: "Finish the home page with at least three place blocks and a footer." },
          { vi: "Làm bài Vận dụng “Những bài ca đi cùng năm tháng”.", en: "Do the application “Songs through the years”." },
          { vi: "Chuẩn bị Bài 26. Liên kết và thanh điều hướng.", en: "Prepare for Lesson 26. Links and the navigation bar." }
        ] }
      ],
      giang: [["Your home page is ready. Next, we add more pages.", "Trang chủ đã xong. Tiếp theo, ta thêm các trang khác."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 26. Liên kết và thanh điều hướng.", en: "See you in Lesson 26. Links and the navigation bar." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What should the footer of our home page hold?", "Chân trang chủ nên chứa gì?", "Contact details, the author's name and the year."]]}, "7": {"t": [["insert", "/ɪnˈsɜːt/", "chèn"], ["embed", "/ɪmˈbed/", "nhúng"]]}, "8": {"t": [["section", "/ˈsekʃn/", "khối, phần"]], "l": [["Build the structure first, then add the content.", "Dựng cấu trúc trước rồi mới thêm nội dung."]]}, "9": {"g": [["Click the text box, type the heading, then choose the paragraph style.", "Nhấn vào hộp văn bản, gõ tiêu đề rồi chọn kiểu đoạn."]]}, "10": {"q": [["Why should we resize a photo before uploading it?", "Vì sao nên thu nhỏ ảnh trước khi tải lên?", "Big photos make the page load slowly."]]}, "11": {"l": [["Show me T or F with your fingers.", "Ra dấu T hoặc F bằng ngón tay."]]}, "12": {"t": [["handle", "/ˈhændl/", "nút kéo chỉnh cỡ"], ["duplicate", "/ˈdjuːplɪkeɪt/", "nhân bản"]]}, "14": {"t": [["footer", "/ˈfʊtə/", "chân trang"]], "g": [["The footer is shared: it appears on every page of the site.", "Chân trang dùng chung, hiện ở mọi trang."]]}, "16": {"l": [["Add one YouTube video and one map to your page.", "Thêm một video YouTube và một bản đồ vào trang."]]}, "19": {"m": "Gọi HS kể ba nhóm lệnh của thẻ Insert bằng tiếng Anh: basic objects, content blocks, Google apps."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
