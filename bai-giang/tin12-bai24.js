/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 24. Xây dựng phần đầu trang web · Chủ đề 7. Ứng dụng tin học · 2 tiết (bài thực hành Google Sites)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai24.html (theo SGK Tin học 12 KNTT; hình do trang vẽ để tóm tắt).
   Tiếp tục dự án “Việt Nam – Vẻ đẹp tiềm ẩn” của Bài 23.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) là tôi suy ra và để trống mã năng lực số, AI;
   tên mục ghi theo giao diện tiếng Việt của Google Sites (kèm tên tiếng Anh) như trang tóm tắt; Google hay đổi giao diện nên có thể khác;
   phần HTML/CSS là mở rộng theo trang tóm tắt; HS cần tài khoản Google (thầy xem quy định tài khoản của trường).
   Hai chương trình Python tự viết, chỉ để minh hoạ: tạo phần địa chỉ web không dấu từ tên trang; kiểm tra độ tương phản chữ tiêu đề với nền
   (công thức tỉ lệ tương phản WCAG; 4,5 cho chữ thường, 3 cho chữ lớn).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai24/. */
window.BAI_GIANG = {
  ma: "tin12-bai24",
  tieuDe: { vi: "Bài 24. Xây dựng phần đầu trang web", en: "Lesson 24. Building the header of a website" },
  tomTat: "../tin-hoc/tin12-bai24.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 làm quen Google Sites, bước 1–2; tiết 2 bước 3–6 và mở rộng HTML/CSS (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Phòng máy nối Internet, mỗi HS hoặc mỗi cặp một máy; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "An Internet computer room, one computer per student or pair; a TV (or projector); this bilingual slideshow." },
        { vi: "Thư mục tư liệu mẫu (logo, favicon, ảnh nền được phép dùng); phiếu từ vựng, Worksheet 24.", en: "A sample materials folder (logo, favicon, licensed background photos); the vocabulary handout, Worksheet 24." }
      ],
      hs: [
        { vi: "Tài khoản Google; tư liệu đã chuẩn bị ở Bài 23.", en: "A Google account; the materials prepared in Lesson 23." },
        { vi: "SGK Tin học 12 (Tin học ứng dụng), bản phác thảo thiết kế của nhóm.", en: "Informatics 12 textbook (Applied Informatics), the group's design sketch." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: HS đọc tên nút Google Sites bằng tiếng Anh (Blank, Add logo, Header type, Preview, Publish), dùng mẫu câu hướng dẫn thao tác và nhận xét phần đầu trang; bảng từ (slide 4), Worksheet 24. Lớp mới làm quen: Mức 2 – dùng giao diện tiếng Việt, đối chiếu tên tiếng Anh. Lớp chuyên sâu: Mức 4 – đổi giao diện Google Sites sang tiếng Anh, làm cả bài.", en: "Level 3: Ss read Google Sites buttons in English (Blank, Add logo, Header type, Preview, Publish) and use phrases to give instructions and comment on headers; word list (slide 4), Worksheet 24. New classes: Level 2 – use the Vietnamese interface and compare the English names. Advanced classes: Level 4 – switch Google Sites to English for the whole lesson." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 24; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "template", am: "/ˈtempleɪt/", nghia: "mẫu có sẵn", cau: "Choose Blank or a template." },
        { tu: "logo", am: "/ˈləʊɡəʊ/", nghia: "biểu trưng", cau: "Click Add logo to upload a picture." },
        { tu: "upload", am: "/ˌʌpˈləʊd/", nghia: "tải lên", cau: "Upload the favicon from your computer." },
        { tu: "banner", am: "/ˈbænə/", nghia: "biểu ngữ", cau: "Banner is a smaller header type than Cover." },
        { tu: "announcement", am: "/əˈnaʊnsmənt/", nghia: "thông báo", cau: "Turn on the announcement banner for news." },
        { tu: "theme", am: "/θiːm/", nghia: "chủ đề giao diện", cau: "The theme sets colours and fonts." },
        { tu: "preview", am: "/ˈpriːvjuː/", nghia: "xem trước", cau: "Preview the site on a phone screen." },
        { tu: "publish", am: "/ˈpʌblɪʃ/", nghia: "xuất bản", cau: "Click Publish again after every change." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Hướng dẫn thao tác", en: "Giving instructions" }, mau: ["Click Settings, then Brand images.", "Hover over the header and choose Header type."] },
          { chucNang: { vi: "Nhận xét phần đầu trang", en: "Commenting on a header" }, mau: ["The title is hard to read on this photo.", "Try a darker picture or white text."] },
          { chucNang: { vi: "Phân biệt khái niệm", en: "Telling ideas apart" }, mau: ["The file name is only for the editor.", "The site name is what visitors see."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc nút, khi hướng dẫn bạn bên cạnh và khi nhận xét phần đầu trang của nhóm khác.", en: "Ss use English to read buttons, guide their neighbours and comment on other groups' headers." }
      },
      c4: {
        content: { vi: "Màn hình Google Sites; sáu bước làm phần đầu trang: tên tệp, logo – tên trang – favicon – thông báo, loại tiêu đề – hình nền, tiêu đề trang, xem trước, xuất bản; mã HTML/CSS tương đương (mở rộng).", en: "The Google Sites screen; six steps for the header: file name, logo – site name – favicon – announcement, header type – background, page title, preview, publish; equivalent HTML/CSS (extension)." },
        communication: { vi: "Dùng mẫu câu ở mục b để hướng dẫn, nhận xét, phân biệt.", en: "Use the frames in b) to instruct, comment and tell ideas apart." },
        cognition: { vi: "Phân biệt tên tệp, tên trang web, tiêu đề trang; chọn loại tiêu đề, màu chữ dễ đọc; so sánh kéo thả với viết mã.", en: "Tell the file name, site name and page title apart; choose a header type and readable colours; compare drag-and-drop with code." },
        culture: { vi: "Dùng ảnh tự chụp hoặc được phép; ghi nguồn; nghĩ đến người khiếm thị (chữ thay thế, độ tương phản).", en: "Use your own or licensed photos; cite sources; think of visually impaired users (alt text, contrast)." }
      },
      phieu: {
        tomTat: [
          "Create a site: sites.google.com → Blank. The editor has a top bar, a work area and a side panel (Insert, Pages, Themes).",
          "Name the file, add the logo, site name and favicon (Settings → Brand images).",
          "Choose a header type (Cover, Large banner, Banner, Title only) and a background picture; type the page title.",
          "Preview on several screens, then Publish; publish again after every change."
        ],
        viDu: {
          de: "Build the header of “Viet Nam – Hidden beauty”.",
          buoc: [
            "Step 1 – File name VN - Ver 1; site name and logo; favicon in Settings → Brand images.",
            "Step 2 – Header type Cover with a landscape photo; page title in white, centred.",
            "Step 3 – Preview on a phone; Publish at sites.google.com/view/ with a short address."
          ]
        },
        cau: [
          { loai: "chon", de: "Where do you upload the favicon in Google Sites?", chon: ["Insert tab", "Settings → Brand images", "Pages tab", "Header type"], dung: 1, dap: "B. Settings → Brand images." },
          { loai: "ghep", de: "Match each name with who sees it.", cap: [["File name", "only the editor (in Drive)"], ["Site name", "visitors, in the header and tab"], ["Page title", "large text in the header"], ["Web address", "the browser address bar"]], dap: "1 – a; 2 – b; 3 – c; 4 – d." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Google Sites has a Save button.", dung: false }, { en: "Visitors see your changes only after you publish again.", dung: true }, { en: "A detailed photo makes a good favicon.", dung: false }, { en: "Cover is the largest header type.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "White text on a background has a contrast ratio of 2.8. Is it readable for normal text (needs 4.5)?", dap: "No: 2.8 < 4.5 (and < 3 for big titles); change the colour or the picture." },
          { loai: "giaiThich", de: "Explain in English why you must click Publish again after editing.", dap: "Visitors see the last published version; the new edits stay in the draft until you publish." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 24; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Tạo được trang web mới, đặt tên tệp, logo, tên trang, favicon.", en: "Creates a new site with a file name, logo, site name and favicon." },
          { vi: "Chọn được loại tiêu đề, hình nền, tiêu đề trang dễ đọc.", en: "Chooses a header type, background and readable page title." },
          { vi: "Xem trước, xuất bản và mở được trang qua URL.", en: "Previews, publishes and opens the site by its URL." }
        ],
        ngonNgu: [
          { vi: "Đọc đúng tên 5 nút Google Sites bằng tiếng Anh.", en: "Reads 5 Google Sites button names correctly in English." },
          { vi: "Hướng dẫn bạn một bước bằng tiếng Anh.", en: "Guides a partner through one step in English." }
        ],
        exit: [
          { vi: "Kể bốn loại tiêu đề.", en: "Name the four header types." },
          { vi: "Tên tệp khác tên trang web thế nào?", en: "How is the file name different from the site name?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: làm phần đầu trang cần những gì?", en: "Warm-up: what does a header need?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nhớ lại phần đầu trang.", en: "Know the objectives; meet the key words; recall the header." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Danh sách việc cần làm; kết quả ghép thẻ.", en: "A to-do list; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What do we need to build the header?", "Cần gì để làm phần đầu trang?"]] },
          thucHien: { vi: "Cặp đôi liệt kê việc cần làm; chơi ghép thẻ.", en: "Pairs list the jobs; they play the matching game.", noi: [["We need a logo and a background photo.", "Cần logo và ảnh nền."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["Then we publish it.", "Sau đó xuất bản."]] },
          ketLuan: { vi: "GV chốt và mở Google Sites.", en: "T sums up and opens Google Sites.", noi: [["Let's open Google Sites together.", "Cùng mở Google Sites."]] }
        } },
      { ten: { vi: "Làm quen Google Sites, bước 1–2", en: "Getting to know Google Sites, steps 1–2" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Tạo trang web mới; nắm màn hình soạn thảo; đặt tên tệp, logo, tên trang, favicon.", en: "Create a new site; know the editor; set the file name, logo, site name and favicon." },
        noiDung: { vi: "Mở Google Sites, chọn Trống; Hình 24.1; bước 1, 2; chương trình tạo địa chỉ web.", en: "Open Google Sites, choose Blank; Figure 24.1; steps 1 and 2; the address maker program." },
        sanPham: { vi: "Trang web mới có tên tệp, logo, tên trang, favicon.", en: "A new site with a file name, logo, site name and favicon." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu tạo trang (slide 7), giới thiệu màn hình (slide 8), bước 1–2 (slide 9), chạy chương trình (slide 10).", en: "T demonstrates creating a site (slide 7), shows the editor (slide 8) and steps 1–2 (slide 9) and runs the program (slide 10).", noi: [["Click Blank to start a new site.", "Nháy Trống để tạo trang mới."]] },
          thucHien: { vi: "HS làm theo; cặp đôi kiểm tra chéo.", en: "Ss follow along; pairs check each other.", noi: [["Where is Brand images?", "Hình ảnh thương hiệu ở đâu?"]] },
          baoCao: { vi: "Một vài HS chiếu kết quả; cả lớp chơi Đúng/Sai (slide 11).", en: "Some Ss show their work; the class plays true/false (slide 11).", noi: [["My favicon is on the tab now.", "Favicon của em đã hiện trên thẻ."]] },
          ketLuan: { vi: "GV chốt ba tên khác nhau: tên tệp, tên trang, tiêu đề trang.", en: "T sums up the three names: file name, site name, page title.", noi: [["The file name is only for you.", "Tên tệp chỉ mình em thấy."]] }
        } },
      { ten: { vi: "Bước 3–6 và mở rộng HTML/CSS", en: "Steps 3–6 and the HTML/CSS extension" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Chọn loại tiêu đề, hình nền, tiêu đề trang dễ đọc; xem trước; xuất bản; đọc mã HTML/CSS tương đương.", en: "Choose the header type, background and a readable title; preview; publish; read the equivalent HTML/CSS." },
        noiDung: { vi: "Bước 3, Hình 24.2; chương trình kiểm tra tương phản; bước 4–6; mã HTML/CSS, Hình 24.3; lỗi thường gặp.", en: "Step 3, Figure 24.2; the contrast checker; steps 4–6; HTML/CSS code, Figure 24.3; common mistakes." },
        sanPham: { vi: "Phần đầu trang hoàn chỉnh đã xuất bản, có URL.", en: "A finished, published header with a URL." },
        toChuc: {
          chuyenGiao: { vi: "GV hướng dẫn bước 3 (slide 12), kiểm tra tương phản (slide 13), bước 4–6 (slide 14), mã (slide 15).", en: "T guides step 3 (slide 12), the contrast check (slide 13), steps 4–6 (slide 14) and the code (slide 15).", noi: [["Is your title easy to read?", "Tiêu đề của em có dễ đọc không?"]] },
          thucHien: { vi: "HS hoàn thiện, xem trước trên điện thoại, xuất bản.", en: "Ss finish, preview on a phone and publish.", noi: [["I'll try Large banner.", "Em sẽ thử Biểu ngữ lớn."]] },
          baoCao: { vi: "HS gửi URL; các bạn mở và nhận xét.", en: "Ss share URLs; others open and comment.", noi: [["Your header looks great on my phone.", "Phần đầu trang của bạn trên điện thoại rất đẹp."]] },
          ketLuan: { vi: "GV nhận xét, nhắc lỗi thường gặp (slide 16).", en: "T comments and reminds Ss of common mistakes (slide 16).", noi: [["Remember to publish again.", "Nhớ xuất bản lại."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ LOGO.", en: "A 6-box game; the LOGO crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá LOGO.", en: "Mystery box answers; the keyword LOGO." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; vận dụng “Những bài ca đi cùng năm tháng”; chuẩn bị Bài 25.", en: "Key points; the “Songs through the years” application; preparing for Lesson 25." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 25 (slide 20).", en: "T comments and asks Ss to prepare Lesson 25 (slide 20).", noi: [["Next lesson we build the body and footer.", "Bài sau ta làm phần thân và chân trang."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 7. Ứng dụng tin học", en: "Topic 7. Applied informatics" },
      tieu: { vi: "Bài 24. Xây dựng phần đầu trang web", en: "Lesson 24. Building the header of a website" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Dự án: “Việt Nam – Vẻ đẹp tiềm ẩn” · Google Sites · 2 tiết", en: "Project: “Viet Nam – Hidden beauty” · Google Sites · 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Today your website goes online.", "Chào cả lớp. Hôm nay trang web của em lên mạng."],
        ["We start with the header, the cover of the site.", "Ta bắt đầu với phần đầu trang, trang bìa của website."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Làm quen màn hình Google Sites, tạo được trang web mới.", en: "Get to know the Google Sites screen and create a new site." },
          { vi: "Xây dựng phần đầu trang: tên tệp, logo, favicon, tên trang, thông báo, loại tiêu đề, hình nền, tiêu đề trang.", en: "Build the header: file name, logo, favicon, site name, announcement, header type, background and page title." },
          { vi: "Xem trước, xuất bản và truy cập trang web qua địa chỉ URL.", en: "Preview, publish and open the site by its URL." },
          { vi: "(Mở rộng) Đọc được mã HTML, CSS tạo phần đầu trang tương tự.", en: "(Extension) Read HTML and CSS code for a similar header." }
        ] }
      ],
      giang: [["By the end of today, you will have a real web address.", "Cuối buổi, em sẽ có một địa chỉ web thật."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Tạo và xuất bản nội dung số; dùng ảnh đúng bản quyền; chia sẻ liên kết an toàn.", en: "Create and publish digital content; use pictures legally; share links safely." }],
            [{ vi: "AI", en: "AI" }, "—", { vi: "Có thể nhờ AI gợi ý câu tiêu đề, khẩu hiệu; ảnh do AI tạo cần ghi rõ.", en: "You may ask AI for title or slogan ideas; label any AI-made picture clearly." }]
          ] } }
      ],
      giang: [["If you use an AI picture, say so on your site.", "Nếu dùng ảnh do AI tạo, hãy ghi rõ trên trang."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["template", "/ˈtempleɪt/", "mẫu có sẵn"],
            ["logo", "/ˈləʊɡəʊ/", "biểu trưng"],
            ["upload", "/ˌʌpˈləʊd/", "tải lên"],
            ["banner", "/ˈbænə/", "biểu ngữ"],
            ["announcement", "/əˈnaʊnsmənt/", "thông báo"],
            ["theme", "/θiːm/", "chủ đề giao diện"],
            ["preview", "/ˈpriːvjuː/", "xem trước"],
            ["publish", "/ˈpʌblɪʃ/", "xuất bản"]
          ] } }
      ],
      tu: [["preview", "/ˈpriːvjuː/", "xem trước"], ["publish", "/ˈpʌblɪʃ/", "xuất bản"]],
      giang: [["These are the buttons you will click today.", "Đây là các nút em sẽ nháy hôm nay."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Làm phần đầu trang cần chuẩn bị và làm gì?", en: "What do we prepare and do to build a header?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Ở Bài 23, phần đầu trang là “trang bìa thu gọn” của trang web. Google Sites giúp làm và xuất bản trang web mà không cần viết mã. Để làm phần đầu trang cho dự án, cần chuẩn bị và làm những việc gì?", en: "In Lesson 23 the header was the “small cover” of a website. Google Sites lets you build and publish a site without code. What do we prepare and do to build our project's header?" } }],
          [{ hoi: { cau: { vi: "Việc nào làm cuối cùng để mọi người xem được trang?", en: "What is the last step so everyone can see the site?" }, chon: [{ vi: "Thêm logo", en: "Add the logo" }, { vi: "Xuất bản", en: "Publish" }, { vi: "Đặt tên tệp", en: "Name the file" }], dung: 1, giai: { vi: "Chuẩn bị tư liệu → tạo trang → tên tệp, logo, favicon → tiêu đề, hình nền → xem trước → xuất bản.", en: "Prepare materials → create the site → file name, logo, favicon → title, background → preview → publish." } } }]
        ] }
      ],
      giang: [["No code today: we drag, drop and click.", "Hôm nay không viết mã: ta kéo, thả và nháy."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["Blank", "tạo trang web trống"],
          ["Add logo", "thêm biểu trưng"],
          ["Brand images", "nơi tải favicon"],
          ["Header type", "chọn kích thước đầu trang"],
          ["Preview", "xem trước trên các thiết bị"],
          ["Publish", "xuất bản, có địa chỉ URL"]
        ] } }
      ],
      giang: [["Match each button with what it does.", "Ghép mỗi nút với công dụng."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Làm quen với Google Sites", en: "Period 1 · 1. Getting to know Google Sites" },
      tieu: { vi: "Mở Google Sites và tạo trang web mới", en: "Opening Google Sites and creating a new site" },
      khoi: [
        { so: [
          { vi: "Đăng nhập tài khoản Google, vào `sites.google.com` (hoặc Google Drive → **Mới → Thêm → Google Sites**).", en: "Sign in to your Google account and go to `sites.google.com` (or Google Drive → **New → More → Google Sites**)." },
          { vi: "Màn hình đầu tiên có: thanh trên cùng (tìm kiếm, ứng dụng Google, tài khoản), phần bắt đầu trang mới (**Trống** hoặc mẫu), danh sách trang gần đây.", en: "The first screen has: a top bar (search, Google apps, account), a start area (**Blank** or a template) and recent sites." },
          { vi: "Nháy **Trống (Blank)** để mở màn hình soạn thảo.", en: "Click **Blank** to open the editor." }
        ] },
        { p: { vi: "Google Sites tự lưu mọi thay đổi vào Google Drive – không có nút Lưu.", en: "Google Sites saves every change to Google Drive automatically – there is no Save button." } }
      ],
      giang: [["Use your own Google account and keep your password private.", "Dùng tài khoản Google của em và giữ kín mật khẩu."]],
      lenh: [["Open Google Sites and click Blank.", "Mở Google Sites và nháy Trống."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Màn hình soạn thảo", en: "Period 1 · The editor" },
      tieu: { vi: "Ba vùng của màn hình soạn thảo", en: "The three areas of the editor" },
      khoi: [
        { cot: [
          [{ hinh: "tin12-bai24/tin12-h24-1.svg", alt: "Màn hình soạn thảo Google Sites: thanh trên cùng, vùng làm việc, bảng bên phải", chu: { vi: "Hình 24.1. Màn hình soạn thảo Google Sites", en: "Figure 24.1. The Google Sites editor" } }],
          [{ bang: {
            dau: [{ vi: "Vùng", en: "Area" }, { vi: "Chức năng", en: "What it does" }],
            hang: [
              [{ vi: "Thanh trên cùng", en: "Top bar" }, { vi: "Tên tệp; Hoàn tác, Làm lại; Xem trước; Sao chép liên kết; Chia sẻ; Cài đặt; Xuất bản", en: "File name; Undo, Redo; Preview; Copy link; Share; Settings; Publish" }],
              [{ vi: "Vùng làm việc", en: "Work area" }, { vi: "Trang đang soạn: đầu trang ở trên, thân trang bên dưới", en: "The page being edited: header on top, body below" }],
              [{ vi: "Bảng bên phải", en: "Side panel" }, { vi: "Thẻ Chèn, Trang, Giao diện", en: "Insert, Pages and Themes tabs" }]
            ] } }]
        ] }
      ],
      giang: [["Find the Publish button. It is at the top right.", "Tìm nút Xuất bản. Nó ở góc trên bên phải."]],
      hoiGV: [["Which tab do we use to add a map?", "Dùng thẻ nào để chèn bản đồ?", "Thẻ Chèn (Insert)."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Thực hành · Bước 1–2", en: "Period 1 · 2. Practice · Steps 1–2" },
      tieu: { vi: "Tên tệp, logo, tên trang web, favicon, thông báo", en: "File name, logo, site name, favicon, announcement" },
      khoi: [
        { bang: {
          dau: [{ vi: "Việc", en: "Job" }, { vi: "Thao tác", en: "How" }, { vi: "Ai thấy?", en: "Who sees it?" }],
          hang: [
            [{ vi: "Tên tệp", en: "File name" }, { vi: "Nháy ô **Trang web không có tiêu đề**, nhập `VN - Ver 1`", en: "Click **Untitled site**, type `VN - Ver 1`" }, { vi: "Chỉ người soạn (trong Drive)", en: "Only the editor (in Drive)" }],
            [{ vi: "Tên trang web", en: "Site name" }, { vi: "Nháy **Nhập tên trang web**, nhập “Tiềm ẩn – Việt Nam”", en: "Click **Enter site name**, type the name" }, { vi: "Người xem: đầu trang, thẻ trình duyệt", en: "Visitors: header and browser tab" }],
            [{ vi: "Logo", en: "Logo" }, { vi: "Góc trên trái đầu trang → **Thêm biểu trưng** → tải lên", en: "Top-left of the header → **Add logo** → upload" }, { vi: "Người xem", en: "Visitors" }],
            [{ vi: "Favicon", en: "Favicon" }, { vi: "**Cài đặt → Hình ảnh thương hiệu → Biểu tượng trang web**", en: "**Settings → Brand images → Favicon**" }, { vi: "Người xem: thẻ trình duyệt", en: "Visitors: browser tab" }],
            [{ vi: "Thông báo (tuỳ chọn)", en: "Announcement (optional)" }, { vi: "**Cài đặt → Biểu ngữ thông báo**, bật, nhập nội dung", en: "**Settings → Announcement banner**, turn on, type text" }, { vi: "Người xem", en: "Visitors" }]
          ] } },
        { p: { vi: "Favicon rất nhỏ: dùng ảnh vuông, đơn giản.", en: "A favicon is tiny: use a simple, square picture." } }
      ],
      giang: [["Three different names: file name, site name and page title.", "Ba tên khác nhau: tên tệp, tên trang web và tiêu đề trang."]],
      lenh: [["Add your logo and favicon now.", "Thêm logo và favicon ngay bây giờ."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Tạo địa chỉ web không dấu (Python)", en: "Making an address without accents (Python)" },
      khoi: [
        { p: { vi: "Khi xuất bản, phần địa chỉ sau `sites.google.com/view/` phải là chữ thường, không dấu, không khoảng trắng. Gõ tên trang (có dấu cũng được), chương trình bỏ dấu, đổi `đ` thành `d` và nối các từ.", en: "When you publish, the part after `sites.google.com/view/` must be lowercase, with no accents and no spaces. Type the site name (accents are fine); the program removes accents, turns the letter d with a stroke into `d` and joins the words." } },
        { py: "# Make a Google Sites web address from a title\nimport unicodedata\ntitle = input(\"Site title: \")\ns = title.replace(\"đ\", \"d\").replace(\"Đ\", \"D\")\ns = unicodedata.normalize(\"NFD\", s)\ns = \"\".join(c for c in s if unicodedata.category(c) != \"Mn\").lower()\nout, dash = \"\", False\nfor c in s:\n    if c.isascii() and c.isalnum():\n        out += c\n        dash = False\n    elif out and not dash:\n        out += \"-\"\n        dash = True\nout = out.strip(\"-\")\nif not out:\n    print(\"Please type a title with letters or numbers.\")\nelse:\n    print(\"Address part:\", out)\n    print(\"Full address: https://sites.google.com/view/\" + out)\n    print(\"Without dashes:\", out.replace(\"-\", \"\"))\n    if len(out) > 30:\n        print(\"Tip: shorter addresses are easier to remember.\")\n    print(\"If it is taken, add a few letters or numbers.\")", vao: "Việt Nam – Vẻ đẹp tiềm ẩn" },
        { p: { vi: "Địa chỉ đã có người dùng thì thêm vài chữ hoặc số.", en: "If the address is taken, add a few letters or numbers." } }
      ],
      giang: [["A short address is easy to share.", "Địa chỉ ngắn dễ chia sẻ."]],
      lenh: [["Make an address for your group's site.", "Tạo địa chỉ cho trang web của nhóm."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Google Sites có nút Lưu.", en: "Google Sites has a Save button.", dung: false, giai: { vi: "Google Sites tự lưu vào Drive.", en: "It saves to Drive automatically." } },
          { vi: "Tên tệp chỉ người soạn thấy.", en: "Only the editor sees the file name.", dung: true },
          { vi: "Favicon được tải lên ở thẻ Chèn.", en: "The favicon is uploaded in the Insert tab.", dung: false, giai: { vi: "Ở Cài đặt → Hình ảnh thương hiệu.", en: "In Settings → Brand images." } },
          { vi: "Thẻ Giao diện dùng để chọn chủ đề, màu, phông.", en: "The Themes tab sets the theme, colours and fonts.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · Bước 3", en: "Period 2 · Step 3" },
      tieu: { vi: "Loại tiêu đề và hình nền", en: "Header type and background" },
      khoi: [
        { cot: [
          [{ hinh: "tin12-bai24/tin12-h24-2.svg", alt: "Bốn loại tiêu đề: Ảnh bìa, Biểu ngữ lớn, Biểu ngữ, Chỉ tiêu đề", chu: { vi: "Hình 24.2. Bốn loại tiêu đề", en: "Figure 24.2. Four header types" } }],
          [{ ds: [
            { vi: "Di chuột vào đầu trang → **Loại tiêu đề**: Ảnh bìa, Biểu ngữ lớn, Biểu ngữ, Chỉ tiêu đề.", en: "Hover over the header → **Header type**: Cover, Large banner, Banner, Title only." },
            { vi: "**Thay đổi hình ảnh**: tải lên, hoặc chọn từ thư viện, Drive, Google Photos, tìm kiếm.", en: "**Change image**: upload, or choose from the gallery, Drive, Google Photos or search." },
            { vi: "Ảnh bìa, biểu ngữ lớn hợp trang chủ; biểu ngữ, chỉ tiêu đề hợp trang con nhiều nội dung.", en: "Cover and large banner suit the home page; banner and title only suit content-heavy subpages." }
          ] }]
        ] }
      ],
      giang: [["A big picture makes a strong first impression.", "Ảnh lớn tạo ấn tượng mạnh ban đầu."]],
      lenh: [["Try all four header types and pick one.", "Thử cả bốn loại tiêu đề và chọn một."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Chữ tiêu đề có dễ đọc trên nền? (Python)", en: "Is the title readable on the background? (Python)" },
      khoi: [
        { p: { vi: "Gõ từng cặp `màu-chữ màu-nền` dạng mã hex, cách nhau dấu phẩy. Chương trình tính tỉ lệ tương phản (theo chuẩn WCAG): từ 4,5 là tốt cho mọi chữ, từ 3 chỉ hợp chữ tiêu đề lớn.", en: "Type each pair `text background` as hex codes, separated by commas. The program works out the contrast ratio (WCAG standard): 4.5 or more is good for all text, 3 or more suits only big titles." } },
        { py: "# Can people read the title on the header background? (contrast ratio)\ndef lum(h):\n    h = h.strip().lstrip(\"#\")\n    if len(h) == 3:\n        h = \"\".join(c * 2 for c in h)\n    rgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]\n    lin = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]\n    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]\nline = input(\"Pairs 'text background' in hex, comma-separated: \")\nfor pair in line.split(\",\"):\n    p = pair.split()\n    if len(p) != 2:\n        continue\n    try:\n        a, b = lum(p[0]), lum(p[1])\n    except ValueError:\n        print(\"Skipped\", pair.strip(), \"- use hex colours like #ffffff\")\n        continue\n    r = (max(a, b) + 0.05) / (min(a, b) + 0.05)\n    if r >= 4.5:\n        verdict = \"good for all text\"\n    elif r >= 3:\n        verdict = \"OK only for big titles\"\n    else:\n        verdict = \"hard to read - change the colour or the picture\"\n    print(p[0], \"on\", p[1] + \": ratio\", round(r, 1), \"-\", verdict)", vao: "#ffffff #0b7a75, #ffff00 #ffffff, #fff #87ceeb" },
        { p: { vi: "Với ảnh nền, lấy màu chủ đạo của vùng sau chữ để thử.", en: "With a photo, test the main colour behind the text." } }
      ],
      giang: [["Good contrast helps everyone, especially people with weak eyesight.", "Tương phản tốt giúp mọi người, nhất là người thị lực kém."]],
      lenh: [["Test the colours of your header.", "Thử màu phần đầu trang của em."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Bước 4–6", en: "Period 2 · Steps 4–6" },
      tieu: { vi: "Tiêu đề trang, xem trước, xuất bản", en: "Page title, preview, publish" },
      khoi: [
        { so: [
          { vi: "**Tiêu đề trang:** nháy chữ **Tiêu đề trang**, nhập “Việt Nam – Vẻ đẹp tiềm ẩn”; bôi đen để chọn kiểu đoạn, cỡ, đậm, màu, căn lề; phông toàn trang ở thẻ **Giao diện**.", en: "**Page title:** click **Your page title** and type the title; select it to choose the style, size, bold, colour and alignment; set the site font in **Themes**." },
          { vi: "**Xem trước:** nháy **Xem trước**, thử màn hình điện thoại, máy tính bảng, màn hình lớn; chữ lẫn vào ảnh thì đổi màu chữ hoặc ảnh.", en: "**Preview:** click **Preview** and try phone, tablet and large screens; if the text blends into the photo, change the colour or the picture." },
          { vi: "**Xuất bản:** nháy **Xuất bản**, nhập phần địa chỉ sau `sites.google.com/view/`, chọn ai được xem; mở bằng **Xem trang web đã xuất bản** hoặc **Sao chép liên kết**.", en: "**Publish:** click **Publish**, type the part after `sites.google.com/view/` and choose who can see it; open it with **View published site** or **Copy link**." }
        ] },
        { p: { vi: "Sau mỗi lần sửa phải **Xuất bản** lại thì người xem mới thấy nội dung mới.", en: "After every edit, **Publish** again so visitors see the new content." } }
      ],
      giang: [["Check your site on a phone. Most visitors use phones.", "Kiểm tra trang trên điện thoại. Phần lớn người xem dùng điện thoại."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 3. Mở rộng: HTML và CSS", en: "Period 2 · 3. Extension: HTML and CSS" },
      tieu: { vi: "Phần đầu trang viết bằng mã", en: "A header written in code" },
      khoi: [
        { cot: [
          [{ ma: "<head>\n  <title>Viet Nam - Hidden beauty</title>\n  <link rel=\"icon\" href=\"favicon.png\">\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<header>\n  <img src=\"logo.png\" alt=\"Logo\" width=\"64\">\n  <h1>Viet Nam - Hidden beauty</h1>\n  <nav>\n    <a href=\"index.html\">Home</a>\n    <a href=\"lien-he.html\">Contact</a>\n  </nav>\n</header>" },
          { ma: "header {\n  background-color: #0b7a75;\n  background-image: url(\"nen.jpg\");\n  background-size: cover;\n  color: white;\n  text-align: center;\n}" }],
          [{ hinh: "tin12-bai24/tin12-h24-3.svg", alt: "Mô phỏng kết quả hiển thị của đoạn mã phần đầu trang", chu: { vi: "Hình 24.3. Kết quả của đoạn mã (chưa có ảnh nền thì dùng màu nền)", en: "Figure 24.3. The code's result (with no photo, the background colour shows)" } },
          { ds: [
            { vi: "Favicon khai báo trong `<head>` bằng `<link rel=\"icon\">`.", en: "The favicon is declared in `<head>` with `<link rel=\"icon\">`." },
            { vi: "`alt` là chữ thay thế khi ảnh không hiện, giúp phần mềm đọc màn hình.", en: "`alt` is the text shown when the image fails and is read by screen readers." }
          ] }]
        ] }
      ],
      giang: [["Google Sites writes code like this for you.", "Google Sites viết mã như thế này giúp em."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Lỗi thường gặp – Luyện tập – Vận dụng", en: "Period 2 · Mistakes, practice and application" },
      tieu: { vi: "Tránh lỗi và luyện thêm", en: "Avoid mistakes and practise more" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Nhầm tên tệp, tên trang web và tiêu đề trang.", en: "Mixing up the file name, site name and page title." },
            { vi: "Logo, favicon quá chi tiết: thu nhỏ chỉ còn chấm mờ.", en: "Too detailed logo or favicon: a blur when small." },
            { vi: "Chữ tiêu đề cùng màu ảnh nền: không đọc được.", en: "Title the same colour as the photo: unreadable." },
            { vi: "Quên **Xuất bản** lại; dùng ảnh không được phép.", en: "Forgetting to **Publish** again; using pictures without permission." }
          ] }],
          [{ p: { vi: "**Luyện tập:** thay đổi loại tiêu đề, hình nền, nội dung, màu chữ và phông chữ tiêu đề; xem trước rồi xuất bản.", en: "**Practice:** change the header type, background, title text, colour and font; preview, then publish." } },
          { p: { vi: "**Vận dụng:** làm phần đầu trang cho đề tài “Những bài ca đi cùng năm tháng”: logo nốt nhạc, ảnh nền hoài cổ được phép dùng, gam màu nâu, be, kem.", en: "**Application:** build the header for “Songs through the years”: a music-note logo, a licensed nostalgic photo, brown, beige and cream colours." } }]
        ] }
      ],
      giang: [["Your own photos are always safe to use.", "Ảnh tự chụp luôn an toàn khi sử dụng."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể bốn loại tiêu đề trong Google Sites.", en: "Name the four header types." }, dap: { vi: "Ảnh bìa, Biểu ngữ lớn, Biểu ngữ, Chỉ tiêu đề.", en: "Cover, Large banner, Banner, Title only." } },
          { cau: { vi: "Favicon được tải lên ở đâu?", en: "Where do you upload the favicon?" }, chon: [{ vi: "Thẻ Chèn", en: "Insert tab" }, { vi: "Cài đặt → Hình ảnh thương hiệu", en: "Settings → Brand images" }, { vi: "Thẻ Trang", en: "Pages tab" }], dung: 1, dap: { vi: "Cài đặt → Hình ảnh thương hiệu.", en: "Settings → Brand images." } },
          { cau: { vi: "Sửa trang xong, làm gì để người xem thấy?", en: "After editing, what makes visitors see it?" }, dap: { vi: "Nháy Xuất bản lại.", en: "Click Publish again." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Tên tệp khác tên trang web thế nào?", en: "How is the file name different from the site name?" }, dap: { vi: "Tên tệp chỉ người soạn thấy trong Drive; tên trang web hiện cho người xem.", en: "The file name is only for the editor in Drive; the site name is shown to visitors." } },
          { cau: { vi: "Chữ tiêu đề khó đọc trên ảnh, sửa thế nào?", en: "The title is hard to read on the photo. How do you fix it?" }, dap: { vi: "Đổi màu chữ, chọn ảnh tối hơn hoặc đổi loại tiêu đề.", en: "Change the text colour, choose a darker photo or change the header type." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "LOGO", hang: [
          { dap: "PUBLISH", vt: 3, goiY: { vi: "Xuất bản để mọi người xem được.", en: "Make the site visible to everyone." } },
          { dap: "COVER", vt: 1, goiY: { vi: "Loại tiêu đề lớn nhất.", en: "The largest header type." } },
          { dap: "IMAGE", vt: 3, goiY: { vi: "Change … – thay đổi hình nền.", en: "Change … – replace the background." } },
          { dap: "FAVICON", vt: 5, goiY: { vi: "Biểu tượng nhỏ trên thẻ trình duyệt.", en: "The small icon on the browser tab." } }
        ], loiKet: { vi: "LOGO – biểu trưng ở góc đầu trang.", en: "LOGO – the brand symbol in the header corner." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Tạo trang: `sites.google.com` → Trống; thanh trên cùng, vùng làm việc, bảng bên phải (Chèn, Trang, Giao diện).", en: "Create a site: `sites.google.com` → Blank; top bar, work area, side panel (Insert, Pages, Themes)." },
          { vi: "Sáu bước: tên tệp → logo, tên trang, favicon, thông báo → loại tiêu đề, hình nền → tiêu đề trang → xem trước → xuất bản.", en: "Six steps: file name → logo, site name, favicon, announcement → header type, background → page title → preview → publish." },
          { vi: "Google Sites tự lưu; sửa xong phải Xuất bản lại.", en: "Google Sites saves itself; publish again after editing." }
        ] },
        { so: [
          { vi: "Hoàn thiện phần đầu trang, gửi URL cho thầy.", en: "Finish the header and send the URL to the teacher." },
          { vi: "Làm bài Vận dụng “Những bài ca đi cùng năm tháng”.", en: "Do the application “Songs through the years”." },
          { vi: "Chuẩn bị Bài 25. Xây dựng phần thân và chân trang web.", en: "Prepare for Lesson 25. Building the body and footer." }
        ] }
      ],
      giang: [["Congratulations: your site is online!", "Chúc mừng: trang web của em đã lên mạng!"]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 25. Xây dựng phần thân và chân trang web.", en: "See you in Lesson 25. Building the body and footer of a website." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What is the last step after we build the header?", "Bước cuối sau khi làm đầu trang là gì?", "Preview and publish the site."]]}, "7": {"l": [["Sign in to your school Google account.", "Đăng nhập tài khoản Google của trường."]]}, "8": {"t": [["side panel", "/saɪd ˈpænl/", "bảng bên"]], "g": [["Google Sites saves your work automatically.", "Google Sites tự động lưu bài làm."]]}, "9": {"t": [["favicon", "/ˈfævɪkɒn/", "biểu tượng trên thẻ trình duyệt"], ["logo", "/ˈləʊɡəʊ/", "biểu trưng"]]}, "10": {"q": [["Why must the web address have no accents or spaces?", "Vì sao địa chỉ web không được có dấu và dấu cách?", "Web addresses only accept plain letters, numbers and hyphens."]]}, "11": {"l": [["Stand up if you think it is true.", "Đứng lên nếu em cho là đúng."]]}, "12": {"l": [["Hover over the header and choose a header type.", "Rê chuột lên đầu trang và chọn kiểu đầu trang."]], "t": [["banner", "/ˈbænə/", "băng rôn, dải ảnh"]]}, "13": {"g": [["Dark text on a light background is easiest to read.", "Chữ tối trên nền sáng dễ đọc nhất."]]}, "14": {"t": [["publish", "/ˈpʌblɪʃ/", "xuất bản"]], "l": [["Preview on a phone screen before you publish.", "Xem trước trên màn hình điện thoại trước khi xuất bản."]]}, "19": {"m": "Mời HS chia sẻ đường link trang của mình và giới thiệu đầu trang bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
