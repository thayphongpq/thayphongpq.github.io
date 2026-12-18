/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 28. Thực hành tổng hợp · Chủ đề 7. Ứng dụng tin học · 2 tiết (dự án Google Sites theo chủ đề tự chọn)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai28.html (theo SGK Tin học 12 KNTT và bài giảng của thầy; hình do trang vẽ để tóm tắt).
   Khép lại dự án Bài 23–27.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) là tôi suy ra và để trống mã năng lực số, AI;
   dự án thực tế thường cần thêm thời gian ở nhà; thang điểm 0–2 cho năm tiêu chí là tôi đề xuất, thầy chỉnh theo cách chấm của tổ.
   Hai chương trình Python tự viết, chỉ để minh hoạ: mô phỏng kéo thả trang (đổi thứ tự, đổi cấp) và thanh điều hướng;
   tổng hợp điểm đánh giá chéo giữa các nhóm.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai28/. */
window.BAI_GIANG = {
  ma: "tin12-bai28",
  tieuDe: { vi: "Bài 28. Thực hành tổng hợp", en: "Lesson 28. Final practice" },
  tomTat: "../tin-hoc/tin12-bai28.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 yêu cầu sản phẩm, bốn nhiệm vụ, sắp xếp trang; tiết 2 điều hướng, giao diện, xuất bản, đánh giá (thầy đối chiếu PPCT giúp; phần xây dựng có thể làm thêm ở nhà)",
    thietBi: {
      gv: [
        { vi: "Phòng máy nối Internet; ti vi (hoặc máy chiếu); bài giảng song ngữ này; trang web mẫu “Việt Nam – Vẻ đẹp tiềm ẩn”.", en: "An Internet computer room; a TV (or projector); this bilingual slideshow; the sample site “Viet Nam – Hidden beauty”." },
        { vi: "Phiếu thiết kế trang web, bảng tiêu chí đánh giá; phiếu từ vựng, Worksheet 28.", en: "A website design sheet and the review rubric; the vocabulary handout, Worksheet 28." }
      ],
      hs: [
        { vi: "Tài khoản Google; tư liệu cho chủ đề nhóm (bài viết, ảnh, video tự làm hoặc được phép).", en: "A Google account; materials for the group topic (own or licensed texts, photos, videos)." },
        { vi: "SGK Tin học 12 (Tin học ứng dụng); sản phẩm Bài 23–27.", en: "Informatics 12 textbook (Applied Informatics); the products of Lessons 23–27." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: HS đọc tên lệnh bằng tiếng Anh (Pages, Settings, Navigation, Top, Side, Themes, Preview, Publish), dùng mẫu câu thuyết minh sản phẩm và nhận xét sản phẩm nhóm bạn; bảng từ (slide 4), Worksheet 28. Lớp mới làm quen: Mức 2 – thuyết minh tiếng Việt, đọc tên phần bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – thuyết minh toàn bộ bằng tiếng Anh.", en: "Level 3: Ss read command names in English (Pages, Settings, Navigation, Top, Side, Themes, Preview, Publish) and use phrases to present their product and review other groups; word list (slide 4), Worksheet 28. New classes: Level 2 – present in Vietnamese, read part names in English. Advanced classes: Level 4 – the whole presentation in English." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 28; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "theme", am: "/θiːm/", nghia: "mẫu giao diện", cau: "Choose a simple theme for the whole site." },
        { tu: "preview", am: "/ˈpriːvjuː/", nghia: "xem trước", cau: "Preview the site on a phone screen." },
        { tu: "publish", am: "/ˈpʌblɪʃ/", nghia: "xuất bản", cau: "Publish again after every change." },
        { tu: "drag and drop", am: "/ˌdræɡ ən ˈdrɒp/", nghia: "kéo thả", cau: "Drag and drop the page under Highlands." },
        { tu: "level", am: "/ˈlevl/", nghia: "cấp", cau: "Cu Chi moves up one level." },
        { tu: "share", am: "/ʃeə/", nghia: "chia sẻ", cau: "Share the site with your group to edit together." },
        { tu: "present", am: "/prɪˈzent/", nghia: "trình bày, thuyết minh", cau: "Each group presents its website." },
        { tu: "criterion", am: "/kraɪˈtɪəriən/", nghia: "tiêu chí", cau: "Navigation is one criterion in the rubric." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Giới thiệu sản phẩm", en: "Presenting a product" }, mau: ["Our website is about our hometown.", "It is for students and visitors."] },
          { chucNang: { vi: "Mô tả điểm nổi bật, khó khăn", en: "Describing highlights and problems" }, mau: ["The best part is the map of local food.", "We had problems with big photos, so we resized them."] },
          { chucNang: { vi: "Nhận xét sản phẩm nhóm bạn", en: "Giving feedback" }, mau: ["The navigation is clear and easy to use.", "You could add sources for the photos."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi thuyết minh sản phẩm và nhận xét theo bảng tiêu chí.", en: "Ss use English to present their products and give feedback with the rubric." }
      },
      c4: {
        content: { vi: "Quy trình xây dựng trang web; yêu cầu sản phẩm; đổi thứ tự, cấp của trang; chế độ thanh điều hướng; mẫu giao diện; xem trước, xuất bản; đánh giá.", en: "The website process; product requirements; reordering pages and changing levels; navigation modes; themes; preview and publish; review." },
        communication: { vi: "Dùng mẫu câu ở mục b để thuyết minh và nhận xét.", en: "Use the frames in b) to present and give feedback." },
        cognition: { vi: "Lập kế hoạch dự án, phân công; tự đánh giá và đánh giá chéo theo tiêu chí.", en: "Plan the project and share tasks; self- and peer-review with criteria." },
        culture: { vi: "Hợp tác trong nhóm; tôn trọng bản quyền và quyền riêng tư khi xuất bản.", en: "Teamwork; respect copyright and privacy when publishing." }
      },
      phieu: {
        tomTat: [
          "Four tasks: choose a topic → analyse and design → build with Google Sites → present the product.",
          "The site needs 3–4 short articles, multimedia, a clear layout, links, a navigation bar with subpages and a form.",
          "Drag pages in the Pages list to change their order and level; Settings → Navigation sets Top or Side mode; Themes styles the whole site.",
          "Preview on phone, tablet and large screens, then Publish; publish again after every change."
        ],
        viDu: {
          de: "Make Cu Chi its own menu item and show the menu at the side.",
          buoc: [
            "Step 1 – Pages: drag Cu Chi to the left, out of South East; it moves up one level.",
            "Step 2 – Settings (gear) → Navigation → Mode: Side.",
            "Step 3 – Preview on a phone screen, then Publish again."
          ]
        },
        cau: [
          { loai: "chon", de: "Where do you switch the navigation bar between Top and Side?", chon: ["Themes", "Settings → Navigation", "Insert → Button", "Pages → + New page"], dung: 1, dap: "B. Settings → Navigation." },
          { loai: "ghep", de: "Match each lesson with its skill.", cap: [["Lesson 23", "Planning and design"], ["Lesson 24", "The header"], ["Lesson 26", "Subpages and links"], ["Lesson 27", "Forms"]], dap: "1 – a; 2 – b; 3 – c; 4 – d." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Dragging a page to the right under another page makes it a subpage.", dung: true }, { en: "A theme changes only the home page.", dung: false }, { en: "Visitors see your edits without publishing again.", dung: false }, { en: "You should preview the site in phone mode too.", dung: true }], dap: "T – F – F – T." },
          { loai: "tinh", de: "A group gets 2, 2, 1, 2, 1 for five criteria (0–2 each). What is the total out of 10?", dap: "2 + 2 + 1 + 2 + 1 = 8 out of 10." },
          { loai: "giaiThich", de: "Explain in English why you should choose a theme early.", dap: "A new theme can change the colours and fonts you set block by block, so choosing it early saves work." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 28; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Lập được bản thiết kế trang web theo chủ đề tự chọn.", en: "Makes a design for a website on a chosen topic." },
          { vi: "Xây dựng được trang web đáp ứng yêu cầu sản phẩm; đổi được thứ tự, cấp trang, chế độ điều hướng, mẫu giao diện.", en: "Builds a site that meets the requirements; changes page order and level, navigation mode and theme." },
          { vi: "Xem trước, xuất bản và thuyết minh được sản phẩm.", en: "Previews, publishes and presents the product." }
        ],
        ngonNgu: [
          { vi: "Thuyết minh sản phẩm bằng tiếng Anh (ít nhất ba câu).", en: "Presents the product in English (at least three sentences)." },
          { vi: "Nhận xét sản phẩm nhóm bạn bằng một câu tiếng Anh.", en: "Gives one sentence of feedback in English." }
        ],
        exit: [
          { vi: "Kể bốn nhiệm vụ của bài thực hành.", en: "Name the four tasks of the project." },
          { vi: "Vì sao phải xem trước ở chế độ điện thoại?", en: "Why preview in phone mode?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: nhìn lại quy trình làm trang web", en: "Warm-up: looking back at the website process" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; tóm tắt quy trình Bài 23–27.", en: "Know the objectives; meet the key words; sum up the process of Lessons 23–27." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Sơ đồ quy trình; kết quả ghép thẻ.", en: "A process diagram; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What are the steps to build a website?", "Các bước làm một trang web là gì?"]] },
          thucHien: { vi: "Cặp đôi tóm tắt quy trình; chơi ghép thẻ.", en: "Pairs sum up the process; they play the matching game.", noi: [["First we plan, then we build.", "Đầu tiên lên kế hoạch, rồi mới xây dựng."]] },
          baoCao: { vi: "Vài cặp trình bày.", en: "Some pairs present.", noi: [["Finally we preview and publish.", "Cuối cùng xem trước và xuất bản."]] },
          ketLuan: { vi: "GV chốt quy trình bốn bước.", en: "T sums up the four-step process.", noi: [["Today you build a site on your own topic.", "Hôm nay các em làm trang web theo chủ đề riêng."]] }
        } },
      { ten: { vi: "Yêu cầu, nhiệm vụ và sắp xếp trang", en: "Requirements, tasks and ordering pages" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nắm yêu cầu sản phẩm; chọn chủ đề, lập thiết kế; đổi thứ tự và cấp của trang.", en: "Know the requirements; choose a topic and design; change page order and level." },
        noiDung: { vi: "Bảng yêu cầu, Hình 28.1; bốn nhiệm vụ; kéo thả trang, Hình 28.2; chương trình mô phỏng kéo thả.", en: "The requirement table, Figure 28.1; the four tasks; dragging pages, Figure 28.2; the drag simulation program." },
        sanPham: { vi: "Bản thiết kế của nhóm; trang web đang xây dựng.", en: "The group design; the site under construction." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu yêu cầu (slide 7), bốn nhiệm vụ (slide 8), làm mẫu kéo thả (slide 9), chạy chương trình (slide 10).", en: "T presents the requirements (slide 7) and four tasks (slide 8), demonstrates dragging (slide 9) and runs the program (slide 10).", noi: [["Make your design before you open Google Sites.", "Lập thiết kế trước khi mở Google Sites."]] },
          thucHien: { vi: "Nhóm chọn chủ đề, lập thiết kế, phân công, bắt đầu xây dựng.", en: "Groups choose a topic, design, share jobs and start building.", noi: [["I will prepare the photos and the logo.", "Em chuẩn bị ảnh và logo."]] },
          baoCao: { vi: "Nhóm trình bày nhanh chủ đề, sơ đồ cây; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups quickly present their topic and tree; the class plays true/false (slide 11).", noi: [["Our website is about our school.", "Trang web của nhóm em nói về trường em."]] },
          ketLuan: { vi: "GV góp ý thiết kế từng nhóm.", en: "T comments on each design.", noi: [["Keep the tree simple: two or three levels.", "Giữ cây đơn giản: hai hoặc ba cấp."]] }
        } },
      { ten: { vi: "Hoàn thiện, xuất bản và đánh giá", en: "Finishing, publishing and review" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Chọn chế độ điều hướng, mẫu giao diện; xem trước, xuất bản; thuyết minh, đánh giá chéo.", en: "Choose the navigation mode and theme; preview and publish; present and peer-review." },
        noiDung: { vi: "Điều hướng, giao diện, Hình 28.3; chương trình tổng hợp điểm; xem trước, xuất bản, bảng tiêu chí; lỗi thường gặp; luyện tập, vận dụng.", en: "Navigation and themes, Figure 28.3; the score program; preview, publish, the rubric; common mistakes; practice and application." },
        sanPham: { vi: "Trang web đã xuất bản; bài thuyết minh; phiếu đánh giá chéo.", en: "A published site; a presentation; peer-review sheets." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu điều hướng, giao diện (slide 12), chạy chương trình (slide 13), xem trước, xuất bản, tiêu chí (slide 14), lỗi (slide 15).", en: "T demonstrates navigation and themes (slide 12), runs the program (slide 13), shows preview, publishing and the rubric (slide 14) and mistakes (slide 15).", noi: [["Preview on a phone before you publish.", "Xem trước trên điện thoại rồi mới xuất bản."]] },
          thucHien: { vi: "Nhóm hoàn thiện, xuất bản, thuyết minh; các nhóm chấm chéo theo tiêu chí.", en: "Groups finish, publish and present; groups score each other with the rubric.", noi: [["The navigation is clear and easy to use.", "Thanh điều hướng rõ ràng, dễ dùng."]] },
          baoCao: { vi: "Nhóm trình bày; lớp tổng hợp điểm.", en: "Groups present; the class totals the scores.", noi: [["You could add sources for the photos.", "Nhóm bạn nên ghi nguồn ảnh."]] },
          ketLuan: { vi: "GV nhận xét, giao luyện tập, vận dụng (slide 16).", en: "T comments and sets practice and application (slide 16).", noi: [["Use the feedback to improve your site.", "Dùng góp ý để cải thiện trang."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả chủ đề.", en: "Consolidate the whole topic." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ SITE.", en: "A 6-box game; the SITE crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá SITE.", en: "Mystery box answers; the keyword SITE." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; hoàn thiện sản phẩm theo góp ý; nộp địa chỉ trang web.", en: "Key points; improving the product with feedback; handing in the site address." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, khen các nhóm (slide 20).", en: "T comments and praises the groups (slide 20).", noi: [["You are all web designers now.", "Giờ các em đều là người thiết kế web."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 7. Ứng dụng tin học", en: "Topic 7. Applied informatics" },
      tieu: { vi: "Bài 28. Thực hành tổng hợp", en: "Lesson 28. Final practice" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Dự án: trang web theo chủ đề tự chọn · Google Sites · 2 tiết", en: "Project: a website on your own topic · Google Sites · 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Today you are the web designers.", "Chào cả lớp. Hôm nay các em là người thiết kế web."],
        ["Each group builds a whole website on its own topic.", "Mỗi nhóm làm trọn một trang web theo chủ đề riêng."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Vận dụng Bài 23–27 xây dựng hoàn chỉnh trang web theo chủ đề tự chọn bằng Google Sites.", en: "Use Lessons 23–27 to build a complete website on a chosen topic with Google Sites." },
          { vi: "Thay đổi vị trí và cấp của trang; đổi hình thức bảng chọn trên thanh điều hướng; chọn mẫu giao diện.", en: "Change page order and level; change the navigation menu style; choose a theme." },
          { vi: "Xem trước, xuất bản và thuyết minh sản phẩm của nhóm.", en: "Preview, publish and present the group's product." }
        ] }
      ],
      giang: [["By the end, your site is online for everyone.", "Cuối bài, trang web của em có mặt trên mạng."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Tạo và xuất bản sản phẩm số; cộng tác trực tuyến; tôn trọng bản quyền, quyền riêng tư.", en: "Create and publish a digital product; collaborate online; respect copyright and privacy." }],
            [{ vi: "AI", en: "AI" }, "—", { vi: "Có thể nhờ AI góp ý bản thiết kế; nội dung, ảnh do nhóm tự làm hoặc được phép và ghi rõ nếu dùng AI.", en: "You may ask AI for feedback on the design; content and photos are your own or licensed, and say so if AI helped." }]
          ] } }
      ],
      giang: [["Be honest about which parts AI helped with.", "Trung thực về phần nào AI đã giúp."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["theme", "/θiːm/", "mẫu giao diện"],
            ["preview", "/ˈpriːvjuː/", "xem trước"],
            ["publish", "/ˈpʌblɪʃ/", "xuất bản"],
            ["drag and drop", "/ˌdræɡ ən ˈdrɒp/", "kéo thả"],
            ["level", "/ˈlevl/", "cấp"],
            ["share", "/ʃeə/", "chia sẻ"],
            ["present", "/prɪˈzent/", "trình bày, thuyết minh"],
            ["criterion", "/kraɪˈtɪəriən/", "tiêu chí"]
          ] } }
      ],
      tu: [["criterion", "/kraɪˈtɪəriən/", "tiêu chí"], ["present", "/prɪˈzent/", "trình bày, thuyết minh"]],
      giang: [["One criterion, two criteria.", "Một tiêu chí: criterion, nhiều tiêu chí: criteria."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Quy trình xây dựng một trang web", en: "The process of building a website" },
      khoi: [
        { cot: [
          [{ p: { vi: "Qua Bài 23–27, em đã cùng nhóm làm trang web “Việt Nam – Vẻ đẹp tiềm ẩn”. Hãy tóm tắt quy trình chung thành các bước hợp lí để tự làm một trang web theo chủ đề khác.", en: "In Lessons 23–27 your group built “Viet Nam – Hidden beauty”. Sum up the general process in sensible steps so you can build a site on another topic." } }],
          [{ hoi: { cau: { vi: "Bước nào phải làm đầu tiên?", en: "Which step comes first?" }, chon: [{ vi: "Mở Google Sites và chèn ảnh", en: "Open Google Sites and insert photos" }, { vi: "Chuẩn bị: ý tưởng, thiết kế, tư liệu", en: "Prepare: idea, design, materials" }, { vi: "Xuất bản", en: "Publish" }], dung: 1, giai: { vi: "Chuẩn bị (Bài 23) → xây dựng: đầu trang (24), thân và chân (25), trang con, liên kết (26), biểu mẫu (27) → hoàn thiện, xem trước → xuất bản, giới thiệu.", en: "Prepare (23) → build: header (24), body and footer (25), subpages and links (26), form (27) → finish and preview → publish and present." } } }]
        ] }
      ],
      giang: [["A good plan saves hours of work.", "Kế hoạch tốt tiết kiệm hàng giờ làm việc."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["Bài 23", "ý tưởng, dàn ý, bố cục, tư liệu"],
          ["Bài 24", "tên, logo, favicon, ảnh nền, tiêu đề"],
          ["Bài 25", "các khối phần thân, chân trang"],
          ["Bài 26", "trang con, liên kết, thanh điều hướng"],
          ["Bài 27", "biểu mẫu Google Forms"],
          ["Bài 28", "hoàn thiện, xuất bản, thuyết minh"]
        ] } }
      ],
      giang: [["Match each lesson with what you learned.", "Ghép mỗi bài với điều em đã học."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Yêu cầu của sản phẩm", en: "Period 1 · 1. Product requirements" },
      tieu: { vi: "Trang web theo chủ đề tự chọn cần có gì?", en: "What does your topic website need?" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Mặt", en: "Area" }, { vi: "Yêu cầu", en: "Requirement" }],
            hang: [
              [{ vi: "Nội dung", en: "Content" }, { vi: "Ít nhất 3–4 bài viết ngắn đúng chủ đề; mỗi trang có tư liệu đa phương tiện", en: "At least 3–4 short articles on the topic; multimedia on every page" }],
              [{ vi: "Bố cục, hình thức", en: "Layout, design" }, { vi: "Đủ đầu trang, thân, chân trang; màu, phông dễ đọc", en: "Header, body and footer; readable colours and fonts" }],
              [{ vi: "Liên kết, điều hướng", en: "Links, navigation" }, { vi: "Liên kết trong bài; thanh điều hướng có bảng chọn tới trang con", en: "Links in articles; a menu with subpages" }],
              [{ vi: "Tương tác", en: "Interaction" }, { vi: "Biểu mẫu hợp lí (góp ý, đăng kí, khảo sát)", en: "A sensible form (feedback, sign-up, survey)" }],
              [{ vi: "Bản quyền", en: "Copyright" }, { vi: "Tư liệu tự làm hoặc được phép, ghi nguồn", en: "Own or licensed materials, with sources" }]
            ] } }],
          [{ hinh: "tin12-bai28/tin12-h28-1.svg", alt: "Bốn nhiệm vụ của bài thực hành tổng hợp", chu: { vi: "Hình 28.1. Bốn nhiệm vụ của bài thực hành tổng hợp", en: "Figure 28.1. The four tasks of the final practice" } }]
        ] }
      ],
      giang: [["These requirements are also the marking criteria.", "Các yêu cầu này cũng là tiêu chí chấm điểm."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Các nhiệm vụ", en: "Period 1 · 2. The tasks" },
      tieu: { vi: "Bốn nhiệm vụ của nhóm", en: "The group's four tasks" },
      khoi: [
        { so: [
          { vi: "**Chọn chủ đề** gần gũi, đủ tư liệu: Trường em; Quê hương em; Câu lạc bộ của lớp; Sách hay nên đọc; Sống xanh; Góc học tập Tin học...", en: "**Choose a topic** that is close to you and has enough materials: Our school; Our hometown; The class club; Good books; Green living; An Informatics corner..." },
          { vi: "**Phân tích, thiết kế** (Bài 23): ý tưởng; sơ đồ cây các trang; bố cục, phông, bảng màu; tư liệu, câu hỏi biểu mẫu; phân công.", en: "**Analyse and design** (Lesson 23): the idea; the page tree; layout, fonts, colours; materials and form questions; who does what." },
          { vi: "**Xây dựng bằng Google Sites:** đầu trang; các trang theo dàn ý; thân, chân trang; liên kết, nút; biểu mẫu; điều hướng, giao diện; xem trước, xuất bản.", en: "**Build with Google Sites:** header; pages from the outline; body and footer; links and buttons; the form; navigation and theme; preview and publish." },
          { vi: "**Thuyết minh** (khoảng nửa trang): trang web nói về gì, cho ai, gồm trang nào, điểm nổi bật, khó khăn và cách giải quyết, địa chỉ trang web.", en: "**Present** (about half a page): what the site is about, who it is for, its pages, highlights, problems and solutions, and its address." }
        ] },
        { p: { vi: "Nút **Chia sẻ với người khác** (hình người có dấu +) cho các bạn trong nhóm cùng chỉnh sửa.", en: "The **Share with others** button (a person with +) lets group members edit together." } }
      ],
      giang: [["Share the jobs so everyone has a part.", "Phân công để ai cũng có phần việc."]],
      lenh: [["Choose your topic and draw the page tree.", "Chọn chủ đề và vẽ sơ đồ cây các trang."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 3a) Thay đổi vị trí và cấp của trang", en: "Period 1 · 3a) Changing page order and level" },
      tieu: { vi: "Kéo thả trong bảng chọn Trang", en: "Drag and drop in the Pages list" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Kéo **lên, xuống**: đổi thứ tự trang; thứ tự trên thanh điều hướng đổi theo.", en: "Drag **up or down**: change the page order; the menu order follows." },
            { vi: "Thả **lệch sang phải** dưới một trang khác: thành trang con, **xuống một cấp**.", en: "Drop **to the right** under another page: it becomes a subpage, **one level down**." },
            { vi: "Kéo **lệch sang trái**: **lên một cấp**.", en: "Drag **to the left**: **one level up**." }
          ] },
          { p: { vi: "Không cần xoá rồi tạo lại trang: nội dung và liên kết được giữ nguyên.", en: "No need to delete and re-create a page: its content and links stay." } }],
          [{ hinh: "tin12-bai28/tin12-h28-2.svg", alt: "Kéo thả trang Bản Đôn vào dưới trang Tây Nguyên", chu: { vi: "Hình 28.2. Kéo thả trang Bản Đôn vào dưới trang Tây Nguyên để thành trang con", en: "Figure 28.2. Dragging Ban Don under Highlands to make it a subpage" } }]
        ] }
      ],
      giang: [["Watch the indent: right means down a level.", "Để ý độ thụt: lệch phải là xuống một cấp."]],
      hoiGV: [["How do you make Cu Chi its own menu item?", "Làm sao để Củ Chi thành một mục riêng trên thanh điều hướng?", "Kéo Củ Chi lệch sang trái ra khỏi Đông Nam Bộ: lên cấp 2."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Mô phỏng kéo thả trang (Python)", en: "Simulating page drags (Python)" },
      khoi: [
        { p: { vi: "Dòng 1: danh sách trang (mỗi dấu `-` là xuống một cấp). Dòng 2: các thao tác `Tên up` (lên một vị trí), `Tên left` (lên một cấp), `Tên right` (xuống một cấp). Chương trình in danh sách trang và thanh điều hướng sau khi kéo.", en: "Line 1: the page list (each `-` is one level down). Line 2: the moves `Name up` (one place up), `Name left` (one level up), `Name right` (one level down). The program prints the page list and the navigation bar after the drags." } },
        { py: "# Drag pages in the Pages list: up = one place up, left = one level up, right = one level down\npages_text = input(\"Pages ('-' per level); ... \")\nmoves_text = input(\"Moves (Name up/left/right); ... \")\npages = []\nfor part in pages_text.split(\";\"):\n    raw = part.strip()\n    if raw:\n        level = len(raw) - len(raw.lstrip(\"-\"))\n        pages.append([raw.lstrip(\"-\").strip(), level])\n\ndef find(name):\n    for i in range(len(pages)):\n        if pages[i][0].lower() == name.lower():\n            return i\n    return -1\n\nfor move in moves_text.split(\";\"):\n    words = move.split()\n    if len(words) < 2:\n        continue\n    name, act = \" \".join(words[:-1]), words[-1].lower()\n    i = find(name)\n    if i < 0:\n        print(\"No page called\", name)\n        continue\n    if act == \"up\" and i > 1:\n        pages[i - 1], pages[i] = pages[i], pages[i - 1]\n    elif act == \"left\" and pages[i][1] > 1:\n        pages[i][1] -= 1\n    elif act == \"right\" and i > 0 and pages[i][1] <= pages[i - 1][1]:\n        pages[i][1] += 1\n    else:\n        print(\"Cannot move\", name, act)\n        continue\n    print(\"Moved:\", name, act)\n\nprint(\"Pages list:\")\nfor name, level in pages:\n    print(\"  \" + \"    \" * level + name)\nbar = []\nfor k in range(len(pages)):\n    name, level = pages[k]\n    if level <= 1:\n        has_kids = level == 1 and k + 1 < len(pages) and pages[k + 1][1] > 1\n        bar.append(name + (\" v\" if has_kids else \"\"))\nprint(\"Navigation bar: | \" + \" | \".join(bar) + \" |\")", vao: "Home; -Highlands; --Ban Don; -South East; --Cu Chi; -Mekong Delta; -Feedback\nCu Chi left; Feedback up" },
        { p: { vi: "Thử `Cu Chi right` để đưa Củ Chi về lại dưới Đông Nam Bộ.", en: "Try `Cu Chi right` to put Cu Chi back under South East." } }
      ],
      giang: [["The menu always follows the Pages list.", "Thanh điều hướng luôn theo danh sách trang."]],
      lenh: [["Plan your group's page order with the program.", "Dùng chương trình sắp thứ tự trang của nhóm."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Nên mở Google Sites làm ngay, thiết kế sau.", en: "Open Google Sites and build first; design later.", dung: false, giai: { vi: "Luôn làm Nhiệm vụ 2 (thiết kế) trước, nếu không các trang sẽ lộn xộn.", en: "Always do Task 2 (design) first, or the pages get messy." } },
          { vi: "Thả lệch sang phải dưới trang khác thì trang thành trang con.", en: "Dropping a page to the right under another makes it a subpage.", dung: true },
          { vi: "Muốn đổi cấp trang phải xoá rồi tạo lại.", en: "To change a page's level you must delete and re-create it.", dung: false, giai: { vi: "Chỉ cần kéo thả trong bảng chọn Trang.", en: "Just drag and drop in the Pages list." } },
          { vi: "Có thể chia sẻ quyền chỉnh sửa cho các bạn trong nhóm.", en: "You can give group members edit access.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3b–c) Thanh điều hướng và mẫu giao diện", en: "Period 2 · 3b–c) Navigation and themes" },
      tieu: { vi: "Bảng chọn ngang hay dọc; mẫu giao diện", en: "Top or side menu; themes" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Nháy **Cài đặt** (bánh răng) → **Điều hướng**.", en: "Click **Settings** (the gear) → **Navigation**." },
            { vi: "Chế độ **Trên cùng** (ngang, ở đầu trang) hoặc **Bên cạnh** (dọc, bên trái, mở bằng biểu tượng ba gạch); có thể chọn màu.", en: "Mode **Top** (across the header) or **Side** (down the left, opened with the three-line icon); you can pick a colour." }
          ] },
          { p: { vi: "Cách nhanh: nháy vào thanh điều hướng, chọn bánh răng hiện ra.", en: "Quick way: click the navigation bar and choose the gear that appears." } },
          { p: { vi: "**Giao diện:** khung bên phải → chọn mẫu (ví dụ Đơn giản), rồi màu chủ đạo, kiểu phông; áp dụng cho cả trang web, các trang trình bày thống nhất.", en: "**Themes:** right panel → pick a theme (for example Simple), then the main colour and font style; it applies to the whole site so pages match." } }],
          [{ hinh: "tin12-bai28/tin12-h28-3.svg", alt: "Hai chế độ hiển thị thanh điều hướng: Trên cùng và Bên cạnh", chu: { vi: "Hình 28.3. Hai chế độ thanh điều hướng: Trên cùng và Bên cạnh", en: "Figure 28.3. Two navigation modes: Top and Side" } }]
        ] }
      ],
      giang: [["Choose the theme early, before fine colour work.", "Chọn mẫu giao diện sớm, trước khi chỉnh màu chi tiết."]],
      lenh: [["Set the navigation mode and choose a theme.", "Đặt chế độ điều hướng và chọn mẫu giao diện."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Tổng hợp điểm đánh giá chéo (Python)", en: "Totalling peer-review scores (Python)" },
      khoi: [
        { p: { vi: "Gõ từng nhóm theo dạng `Tên: năm điểm`, cách nhau dấu chấm phẩy; mỗi tiêu chí (nội dung, hình thức, điều hướng, biểu mẫu, thuyết minh) chấm 0, 1 hoặc 2. Chương trình xếp hạng và chỉ ra tiêu chí cần cải thiện của từng nhóm.", en: "Type each group as `Name: five scores`, separated by semicolons; each criterion (content, design, navigation, form, presentation) gets 0, 1 or 2. The program ranks the groups and shows what each should improve." } },
        { py: "# Peer review: each group gets 0-2 points for 5 criteria\ncriteria = [\"Content\", \"Design\", \"Navigation\", \"Form\", \"Presentation\"]\nline = input(\"Group: 5 scores (0-2); ... \")\nresults = []\nfor part in line.split(\";\"):\n    if \":\" not in part:\n        continue\n    name, nums = part.split(\":\", 1)\n    s = [int(x) for x in nums.split() if x.isdigit()]\n    if len(s) != 5 or max(s) > 2:\n        print(name.strip(), \"- please give exactly 5 scores from 0 to 2\")\n        continue\n    results.append((sum(s), name.strip(), s))\nresults.sort(reverse=True)\nfor total, name, s in results:\n    weak = [criteria[i] for i in range(5) if s[i] == min(s)]\n    print(name.ljust(10), str(total) + \"/10\", \" improve:\", \", \".join(weak) if min(s) < 2 else \"all criteria met\")\nif results:\n    print(\"Best site:\", results[0][1])", vao: "Viet Nam: 2 2 2 1 2; Our School: 2 1 2 2 1; Green Life: 1 2 1 2 2" },
        { p: { vi: "Nhập điểm thật của lớp sau phần thuyết minh.", en: "Enter your class's real scores after the presentations." } }
      ],
      giang: [["The lowest score shows where to improve.", "Điểm thấp nhất cho biết cần cải thiện ở đâu."]],
      lenh: [["Score each group fairly with the rubric.", "Chấm mỗi nhóm công bằng theo bảng tiêu chí."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3d) Xem trước, xuất bản · 4. Đánh giá", en: "Period 2 · 3d) Preview, publish · 4. Review" },
      tieu: { vi: "Đưa trang web lên mạng và nhận xét", en: "Putting the site online and reviewing it" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Xem trước** (con mắt): thử ở cỡ điện thoại, máy tính bảng, màn hình lớn; nháy mọi liên kết, điền thử biểu mẫu.", en: "**Preview** (the eye): try phone, tablet and large screens; click every link and test the form." },
            { vi: "**Xuất bản** (góc trên phải): lần đầu nhập phần cuối địa chỉ sites.google.com/view/ten-trang-web; chọn ai được xem.", en: "**Publish** (top right): the first time, type the end of the address sites.google.com/view/site-name; choose who can view." },
            { vi: "Sửa xong phải **xuất bản lại**.", en: "After edits, **publish again**." }
          ] }],
          [{ bang: {
            dau: [{ vi: "Tiêu chí", en: "Criterion" }, { vi: "Câu hỏi kiểm tra", en: "Check" }],
            hang: [
              [{ vi: "Nội dung", en: "Content" }, { vi: "Đúng chủ đề, đủ bài, có đa phương tiện, ghi nguồn?", en: "On topic, enough articles, multimedia, sources?" }],
              [{ vi: "Hình thức", en: "Design" }, { vi: "Đủ ba phần, màu phông hài hoà, tốt trên điện thoại?", en: "Three parts, matching colours and fonts, good on phones?" }],
              [{ vi: "Điều hướng", en: "Navigation" }, { vi: "Đúng cấu trúc cây, liên kết mở đúng trang?", en: "Follows the tree, links open the right pages?" }],
              [{ vi: "Tương tác", en: "Interaction" }, { vi: "Biểu mẫu hợp lí, không hỏi thông tin thừa?", en: "Sensible form, no unneeded details?" }],
              [{ vi: "Thuyết minh", en: "Presentation" }, { vi: "Rõ mục đích, đối tượng, điểm nổi bật?", en: "Clear purpose, audience, highlights?" }]
            ] } }]
        ] }
      ],
      giang: [["Publish only what you are happy for everyone to see.", "Chỉ xuất bản những gì em sẵn lòng cho mọi người xem."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Lỗi thường gặp", en: "Period 2 · Common mistakes" },
      tieu: { vi: "Lỗi thường gặp và cách khắc phục", en: "Common mistakes and fixes" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lỗi", en: "Mistake" }, { vi: "Cách khắc phục", en: "Fix" }],
          hang: [
            [{ vi: "Làm ngay trên Google Sites, không có thiết kế", en: "Building with no design" }, { vi: "Luôn làm Nhiệm vụ 2 trước", en: "Always do Task 2 first" }],
            [{ vi: "Thả nhầm trang thành trang con khi chỉ muốn đổi thứ tự", en: "Accidentally making a subpage when reordering" }, { vi: "Kéo trang lệch sang trái để lên cấp", en: "Drag it to the left to move it up a level" }],
            [{ vi: "Đổi mẫu giao diện sau khi đã chỉnh màu từng khối", en: "Changing the theme after colouring each block" }, { vi: "Chọn mẫu giao diện sớm", en: "Choose the theme early" }],
            [{ vi: "Chỉ xem trước ở màn hình máy tính", en: "Previewing only on a computer screen" }, { vi: "Xem cả chế độ điện thoại", en: "Check phone mode too" }],
            [{ vi: "Đưa số điện thoại, địa chỉ nhà, ảnh bạn bè chưa được đồng ý", en: "Publishing phone numbers, home addresses, friends' photos without permission" }, { vi: "Bỏ đi: trang xuất bản thì ai cũng xem được", en: "Remove them: anyone can see a published site" }]
          ] } }
      ],
      giang: [["Ask your friends before you publish their photos.", "Hỏi bạn trước khi đăng ảnh của bạn."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Sắp xếp trang và chọn giao diện", en: "Ordering pages and choosing a theme" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:** kéo Tây Nam Bộ lên trên Tây Nguyên; kéo Củ Chi ra khỏi Đông Nam Bộ rồi đưa trở lại; quan sát thanh điều hướng thay đổi; xem trước, xuất bản lại.", en: "**Practice:** drag Mekong Delta above Highlands; drag Cu Chi out of South East and back again; watch the navigation bar change; preview and publish again." } }],
          [{ p: { vi: "**Vận dụng:** với “Những bài ca đi cùng năm tháng”: sắp Trang chủ, Ca khúc, Nhạc sĩ, Ca sĩ, Góp ý; đặt điều hướng Trên cùng; chọn mẫu giao diện trang nhã, gam ấm (nâu, be) gợi hoài cổ, phông dễ đọc; xem trước trên máy tính và điện thoại; xuất bản lại.", en: "**Application:** for “Songs through the years”: order Home, Songs, Composers, Singers, Feedback; set navigation to Top; choose an elegant theme with warm colours (brown, beige) for a nostalgic feel and a readable font; preview on computer and phone; publish again." } }]
        ] }
      ],
      giang: [["The theme should match the feeling of your topic.", "Mẫu giao diện nên hợp với cảm xúc của chủ đề."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể bốn nhiệm vụ của bài thực hành tổng hợp.", en: "Name the four tasks of the final practice." }, dap: { vi: "Chọn chủ đề; phân tích, thiết kế; xây dựng bằng Google Sites; thuyết minh.", en: "Choose a topic; analyse and design; build with Google Sites; present." } },
          { cau: { vi: "Đặt thanh điều hướng ngang ở đầu trang bằng cách nào?", en: "How do you put the menu across the top?" }, chon: [{ vi: "Giao diện → Đơn giản", en: "Themes → Simple" }, { vi: "Cài đặt → Điều hướng → Trên cùng", en: "Settings → Navigation → Top" }, { vi: "Chèn → Nút", en: "Insert → Button" }], dung: 1, dap: { vi: "Cài đặt → Điều hướng → Chế độ Trên cùng.", en: "Settings → Navigation → Mode: Top." } },
          { cau: { vi: "Biến một trang thành trang con mà không tạo lại?", en: "Make a page a subpage without re-creating it?" }, dap: { vi: "Kéo thả lệch sang phải dưới trang mẹ trong bảng chọn Trang.", en: "Drag it to the right under the parent in the Pages list." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Mẫu giao diện có lợi ích gì?", en: "Why use a theme?" }, dap: { vi: "Tiết kiệm thời gian, các trang trình bày thống nhất.", en: "It saves time and makes all pages match." } },
          { cau: { vi: "Bài thuyết minh cần nêu gì?", en: "What should the presentation include?" }, dap: { vi: "Mục đích, ý nghĩa, đối tượng, các trang, điểm nổi bật, khó khăn và cách giải quyết, địa chỉ trang web.", en: "Purpose, meaning, audience, pages, highlights, problems and solutions, the site address." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "SITE", hang: [
          { dap: "PUBLISH", vt: 5, goiY: { vi: "Đưa trang web lên mạng cho mọi người xem.", en: "Put the site online for everyone." } },
          { dap: "PREVIEW", vt: 4, goiY: { vi: "Xem như người xem trước khi xuất bản.", en: "See it as visitors do before publishing." } },
          { dap: "TOP", vt: 0, goiY: { vi: "Chế độ thanh điều hướng nằm ngang ở đầu trang.", en: "The navigation mode across the header." } },
          { dap: "SIDE", vt: 3, goiY: { vi: "Chế độ thanh điều hướng dọc bên trái.", en: "The navigation mode down the left." } }
        ], loiKet: { vi: "SITE – trang web của nhóm em đã hoàn thành.", en: "SITE – your group's website is finished." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Bốn nhiệm vụ: chọn chủ đề → phân tích, thiết kế → xây dựng bằng Google Sites → thuyết minh sản phẩm.", en: "Four tasks: choose a topic → analyse and design → build with Google Sites → present the product." },
          { vi: "Kéo thả trong bảng chọn Trang để đổi thứ tự, cấp; Cài đặt → Điều hướng: Trên cùng hoặc Bên cạnh; Giao diện cho cả trang web.", en: "Drag in the Pages list to change order and level; Settings → Navigation: Top or Side; Themes for the whole site." },
          { vi: "Xem trước trên nhiều kích thước màn hình rồi Xuất bản; sửa xong phải xuất bản lại.", en: "Preview on several screen sizes, then Publish; publish again after edits." }
        ] },
        { so: [
          { vi: "Hoàn thiện trang web theo góp ý của các nhóm và thầy cô.", en: "Improve your site with feedback from the groups and the teacher." },
          { vi: "Nộp địa chỉ trang web và bài thuyết minh.", en: "Hand in the site address and the presentation text." },
          { vi: "Làm bài Vận dụng “Những bài ca đi cùng năm tháng”.", en: "Do the application “Songs through the years”." }
        ] }
      ],
      giang: [["You have built a real website from start to finish.", "Các em đã làm một trang web thật từ đầu đến cuối."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Chúc các nhóm hoàn thiện và giới thiệu thật tốt trang web của mình.", en: "Good luck finishing and presenting your websites." } }],
      giang: [["Thank you, everyone. Well done on your websites!", "Cảm ơn cả lớp. Các em đã làm trang web rất tốt!"]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What is the first step when we build a website?", "Bước đầu tiên khi xây dựng trang web là gì?", "Choose a topic and plan the site."]]}, "7": {"t": [["requirement", "/rɪˈkwaɪəmənt/", "yêu cầu"], ["criterion", "/kraɪˈtɪəriən/", "tiêu chí"]]}, "8": {"l": [["Choose a topic that is close to you and has enough materials.", "Chọn chủ đề gần gũi và đủ tư liệu."]], "t": [["analyse", "/ˈænəlaɪz/", "phân tích"]]}, "9": {"g": [["Drag a page up or down to change the menu order.", "Kéo trang lên hoặc xuống để đổi thứ tự menu."]]}, "11": {"l": [["Stand up if you think it is true.", "Đứng lên nếu em cho là đúng."]]}, "12": {"t": [["theme", "/θiːm/", "chủ đề giao diện"]], "q": [["Where can we change the menu from top to side?", "Đổi menu từ trên xuống bên ở đâu?", "Settings, then Navigation."]]}, "13": {"t": [["peer review", "/pɪə rɪˈvjuː/", "đánh giá chéo"]]}, "14": {"t": [["preview", "/ˈpriːvjuː/", "xem trước"], ["publish", "/ˈpʌblɪʃ/", "xuất bản"]], "l": [["Click every link before you publish.", "Nhấn thử mọi liên kết trước khi xuất bản."]]}, "16": {"m": "Cho các nhóm luyện câu mở đầu thuyết trình: Our website is about…, It has … pages."}, "19": {"l": [["Each group, present your site in three minutes.", "Mỗi nhóm trình bày trang web trong ba phút."]], "m": "Khen nhóm có bài trình bày tiếng Anh tốt nhất để khuyến khích cả lớp."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
