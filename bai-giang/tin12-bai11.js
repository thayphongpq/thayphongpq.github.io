/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 11. Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web · Chủ đề 4 · 2 tiết (PPCT 1LT + 1TH: tiết 1 lí thuyết, tiết 2 thực hành)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai11.html (theo SGK Tin học 12 KNTT, tr. 62–66 và bài giảng của thầy); PPCT Tin học 12 của tổ (AI 12.C2.1; PPCT không ghi mã năng lực số).
   Chưa đối chiếu với tệp PowerPoint Bài 11 (không tìm thấy trên Drive). Không nhúng video vào bài giảng, theo cách làm của Tin 11; thẻ video được dạy bằng mã và hình mô phỏng.
   Thầy kiểm tra giúp: Nhiệm vụ 1 (trang Câu lạc bộ Nhiếp ảnh) do trang tóm tắt soạn thêm; Nhiệm vụ 2 theo bài giảng của thầy; định dạng WebP, thẻ source,
   thuộc tính poster, allowfullscreen là phần mở rộng; slide AI là phần mở rộng theo mã 12.C2.1; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải.
   Hai chương trình Python tự viết, chỉ để minh hoạ: tính kích thước ảnh theo tỉ lệ và báo ảnh bị méo; chọn thẻ phù hợp cho từng tệp, đổi địa chỉ YouTube sang dạng /embed/.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai11/. */
window.BAI_GIANG = {
  ma: "tin12-bai11",
  tieuDe: { vi: "Bài 11. Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web", en: "Lesson 11. Adding media files and inline frames to a web page" },
  tomTat: "../tin-hoc/tin12-bai11.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · PPCT: 1 tiết lí thuyết + 1 tiết thực hành",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Notepad++ (hoặc Visual Studio Code), trình duyệt, loa; vài tệp ảnh .jpg, âm thanh .mp3, video .mp4 mẫu; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A lab with Notepad++ (or Visual Studio Code), a browser and speakers; sample .jpg, .mp3 and .mp4 files; TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 11 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 11 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi; thư mục website_clb của Bài 10.", en: "Informatics 12 textbook (Applied Informatics), notebook; the website_clb folder from Lesson 10." },
        { vi: "Ôn đường dẫn tương đối và thuộc tính target.", en: "Revise relative paths and the target attribute." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: img (image), src (source), alt (alternative text), audio, video, iframe (inline frame) đều là tiếng Anh, nên dạy được nhiều bằng tiếng Anh; bảng từ (slide 4), Worksheet 11. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên đầy đủ bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 3: img (image), src (source), alt (alternative text), audio, video and iframe (inline frame) are all English, so much can be taught in English; word list (slide 4), Worksheet 11. New classes: Level 2 – teach in Vietnamese and read full names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 11; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "bitmap", am: "/ˈbɪtmæp/", nghia: "ảnh điểm ảnh", cau: "A JPG photo is a bitmap image." },
        { tu: "vector", am: "/ˈvektə/", nghia: "ảnh vectơ", cau: "A vector logo stays sharp when you zoom in." },
        { tu: "alternative text", am: "/ɔːlˈtɜːnətɪv tekst/", nghia: "văn bản thay thế", cau: "Always add alternative text to images." },
        { tu: "aspect ratio", am: "/ˈæspekt ˈreɪʃiəʊ/", nghia: "tỉ lệ khung hình", cau: "Keep the aspect ratio so the photo is not stretched." },
        { tu: "controls", am: "/kənˈtrəʊlz/", nghia: "thanh điều khiển", cau: "Add controls so users can pause the video." },
        { tu: "embed", am: "/ɪmˈbed/", nghia: "nhúng", cau: "We embed a YouTube video with an iframe." },
        { tu: "inline frame", am: "/ˈɪnlaɪn freɪm/", nghia: "khung nội tuyến", cau: "An inline frame shows another page inside this one." },
        { tu: "source", am: "/sɔːs/", nghia: "nguồn (tệp nguồn)", cau: "The src attribute gives the source file." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Chọn định dạng", en: "Choosing a format" }, mau: ["We should use PNG because it has a transparent background.", "SVG is better for logos because it stays sharp."] },
          { chucNang: { vi: "Mô tả mã", en: "Describing code" }, mau: ["This video is 320 pixels wide and starts muted.", "The image is 400 pixels wide; the height is calculated."] },
          { chucNang: { vi: "Tìm lỗi", en: "Finding errors" }, mau: ["The image does not show because the path is wrong.", "The video has no buttons because controls is missing."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên thẻ, thuộc tính, kết quả hai chương trình và khi giải thích vì sao ảnh, video không hiện.", en: "Ss use English when they read tags, attributes and program results, and when they explain why an image or video does not show." }
      },
      c4: {
        content: { vi: "Định dạng ảnh điểm ảnh, vectơ; thẻ img (src, alt, width, height, title); audio, video (controls, autoplay, muted, loop, poster), source; khung nội tuyến iframe (src, width, height, name), liên kết có target trùng tên khung.", en: "Bitmap and vector formats; img (src, alt, width, height, title); audio and video (controls, autoplay, muted, loop, poster), source; iframe (src, width, height, name) and links whose target matches the frame name." },
        communication: { vi: "Dùng mẫu câu ở mục b để chọn định dạng, mô tả mã và tìm lỗi.", en: "Use the frames in b) to choose formats, describe code and find errors." },
        cognition: { vi: "Tính kích thước ảnh theo tỉ lệ; so sánh ưu, nhược điểm của khung nội tuyến.", en: "Calculate image sizes by ratio; compare the pros and cons of inline frames." },
        culture: { vi: "Câu lạc bộ Nhiếp ảnh, Quốc ca, lễ khai giảng; văn bản thay thế giúp người khiếm thị.", en: "A photography club, the national anthem and the school opening day; alternative text helps blind users." }
      },
      phieu: {
        tomTat: [
          "Bitmap images (JPG, PNG, GIF, WebP) store each pixel; vector images (SVG) stay sharp when zoomed.",
          "<img src=\"...\" alt=\"...\" width=\"...\"> has no closing tag; set only one of width or height to keep the shape.",
          "<audio> and <video> need controls to show buttons; autoplay usually needs muted; <source> gives several formats.",
          "<iframe src=\"...\" name=\"frame\"> shows another page inside this page; <a target=\"frame\"> opens a page in it."
        ],
        viDu: {
          de: "A photo is 720 x 450 pixels and is inserted with width=\"600\" only. What size is it on the page?",
          buoc: [
            "Step 1 – Only the width is set, so the browser keeps the aspect ratio.",
            "Step 2 – Height = 450 x 600 / 720 = 375 pixels.",
            "Step 3 – The image shows at 600 x 375 pixels."
          ]
        },
        cau: [
          { loai: "chon", de: "Which attribute of img is required?", chon: ["alt", "src", "width", "title"], dung: 1, dap: "B. src gives the path to the image file." },
          { loai: "ghep", de: "Match each attribute with its job.", cap: [["alt", "văn bản thay thế"], ["controls", "hiện nút điều khiển"], ["poster", "ảnh trước khi phát video"], ["name", "tên khung nội tuyến"]], dap: "1 – văn bản thay thế; 2 – hiện nút điều khiển; 3 – ảnh trước khi phát video; 4 – tên khung nội tuyến." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "img can only show JPG files.", dung: false }, { en: "SVG is a vector format.", dung: true }, { en: "A YouTube watch?v= address works as an iframe src.", dung: false }, { en: "A link with target equal to the iframe name opens inside the frame.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "A photo is 800 x 600 pixels and is inserted with height=\"300\" only. What is the width?", dap: "800 x 300 / 600 = 400 pixels." },
          { loai: "giaiThich", de: "Explain in English why you should always write alt for an image.", dap: "alt shows when the image cannot load, and screen readers read it to blind users." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 11; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Phân biệt ảnh điểm ảnh và ảnh vectơ; chọn định dạng phù hợp.", en: "Tells bitmap and vector images apart and chooses a suitable format." },
          { vi: "Chèn đúng ảnh, âm thanh, video với các thuộc tính chính.", en: "Inserts images, sound and video with the main attributes." },
          { vi: "Tạo khung nội tuyến và liên kết mở trang trong khung.", en: "Makes an inline frame and links that open pages in it." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng wide, high, muted, embed.", en: "Uses wide, high, muted and embed correctly." },
          { vi: "Giải thích lỗi bằng câu có because.", en: "Explains errors with a because sentence." }
        ],
        exit: [
          { vi: "Viết thẻ chèn âm thanh nhac.mp3 có thanh điều khiển.", en: "Write the tag for nhac.mp3 with controls." },
          { vi: "Viết liên kết mở tin_tuc.html trong khung name=\"khung\".", en: "Write a link that opens tin_tuc.html in the frame named khung." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: vì sao trang web hấp dẫn hơn sách?", en: "Warm-up: why is a web page more exciting than a book?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy vai trò của đa phương tiện.", en: "Know the objectives; meet the key words; see the role of multimedia." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Why do many people prefer the web version?", "Vì sao nhiều người thích bản trên web hơn?"]] },
          thucHien: { vi: "Cặp đôi thảo luận; chơi ghép thẻ.", en: "Pairs discuss; they play the matching game.", noi: [["The web has pictures, sound and video.", "Trang web có hình, âm thanh và video."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["We can play and pause the video ourselves.", "Ta tự phát và dừng video."]] },
          ketLuan: { vi: "GV dẫn vào chèn ảnh.", en: "T leads in to adding images.", noi: [["Today we add media to our pages.", "Hôm nay ta chèn đa phương tiện vào trang."]] }
        } },
      { ten: { vi: "Chèn ảnh, âm thanh, video", en: "Adding images, sound and video" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Biết định dạng ảnh, âm thanh, video; chèn được bằng img, audio, video.", en: "Know image, sound and video formats; insert them with img, audio and video." },
        noiDung: { vi: "Hoạt động 1 (định dạng ảnh); thẻ img; chương trình tính kích thước ảnh; audio, video, Hoạt động 2.", en: "Activity 1 (image formats); the img tag; the image size program; audio, video and Activity 2." },
        sanPham: { vi: "Bảng phân loại định dạng; đáp án Hoạt động 2.", en: "The format classification; Activity 2 answers." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu Hoạt động 1 (slide 7), giảng img (slide 8), chạy chương trình (slide 9), giảng audio, video (slide 10).", en: "T sets Activity 1 (slide 7), explains img (slide 8), runs the program (slide 9) and explains audio and video (slide 10).", noi: [["Set only the width to keep the shape.", "Chỉ đặt chiều rộng để giữ hình dạng."]] },
          thucHien: { vi: "HS xếp định dạng vào hai nhóm, tính kích thước ảnh, đọc mã video.", en: "Ss sort the formats into two groups, calculate image sizes and read the video code.", noi: [["This video is 320 pixels wide.", "Video này rộng 320 pixel."]] },
          baoCao: { vi: "HS trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Ss present; the class plays true/false (slide 11).", noi: [["SVG is better for logos because it stays sharp.", "SVG hợp với logo vì luôn sắc nét."]] },
          ketLuan: { vi: "GV chốt các thẻ và thuộc tính chính.", en: "T sums up the main tags and attributes.", noi: [["No controls, no buttons.", "Không có controls thì không có nút."]] }
        } },
      { ten: { vi: "Khung nội tuyến; thực hành Nhiệm vụ 1, 2", en: "Inline frames; Tasks 1 and 2" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Tạo khung nội tuyến; làm trang câu lạc bộ có ảnh, video, âm thanh và khung nội tuyến.", en: "Make inline frames; build club pages with images, video, sound and an inline frame." },
        noiDung: { vi: "Thẻ iframe, name, target; chương trình chọn thẻ; Nhiệm vụ 1; Nhiệm vụ 2; lỗi thường gặp, luyện tập.", en: "The iframe tag, name and target; the tag chooser; Task 1; Task 2; common mistakes and practice." },
        sanPham: { vi: "Tệp nhiep_anh.html và cau_lac_bo.html chạy được.", en: "Working nhiep_anh.html and cau_lac_bo.html files." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng iframe (slide 12), chạy chương trình (slide 13), giao Nhiệm vụ 1 (slide 14), Nhiệm vụ 2 (slide 15), luyện tập (slide 16).", en: "T explains iframes (slide 12), runs the program (slide 13) and sets Task 1 (slide 14), Task 2 (slide 15) and practice (slide 16).", noi: [["The target must match the frame name.", "target phải trùng tên khung."]] },
          thucHien: { vi: "HS làm hai nhiệm vụ, thử phát video, nháy liên kết.", en: "Ss do both tasks, play the video and click the links.", noi: [["The video does not play because the path is wrong.", "Video không phát vì sai đường dẫn."]] },
          baoCao: { vi: "Vài HS chiếu trang.", en: "Some Ss show their pages.", noi: [["The sports page opens inside the frame.", "Trang thể thao mở bên trong khung."]] },
          ketLuan: { vi: "GV chốt ưu, nhược điểm của khung nội tuyến.", en: "T sums up the pros and cons of inline frames.", noi: [["Too many frames make a page slow.", "Nhiều khung quá làm trang chậm."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ MEDIA.", en: "A 6-box game; the MEDIA crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá MEDIA.", en: "Mystery box answers; the keyword MEDIA." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; nhúng bài hát yêu thích vào trang giới thiệu bản thân; chuẩn bị Bài 12.", en: "Key points; embedding a favourite song in the about-me page; preparing for Lesson 12." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 12 (slide 20).", en: "T comments and asks Ss to prepare Lesson 12 (slide 20).", noi: [["Next lesson we make forms.", "Bài sau ta tạo biểu mẫu."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính", en: "Topic 4. Solving problems with the help of computers" },
      tieu: { vi: "Bài 11. Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web", en: "Lesson 11. Adding media files and inline frames to a web page" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (1 lí thuyết + 1 thực hành)", en: "Time: 2 periods (1 theory + 1 practice)" } }
      ],
      giang: [
        ["Good morning, class. Our pages have only text so far.", "Chào cả lớp. Đến giờ trang của ta mới chỉ có chữ."],
        ["Today we add pictures, sound, video and frames.", "Hôm nay ta thêm hình ảnh, âm thanh, video và khung."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết các định dạng ảnh, âm thanh, video thường dùng trên trang web.", en: "Know common image, sound and video formats on the web." },
          { vi: "Chèn được ảnh, âm thanh, video bằng img, audio, video và các thuộc tính của chúng.", en: "Insert images, sound and video with img, audio, video and their attributes." },
          { vi: "Chèn được khung nội tuyến bằng iframe; mở trang trong khung bằng liên kết có target.", en: "Insert inline frames with iframe; open pages in them with links that use target." }
        ] }
      ],
      giang: [["By the end, your club page will have photos and a video.", "Cuối bài, trang câu lạc bộ của em sẽ có ảnh và video."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Chọn định dạng tệp phù hợp; viết alt giúp người khiếm thị; dùng ảnh, nhạc đúng bản quyền.", en: "Choose suitable file formats; write alt text for blind users; use pictures and music legally." }],
            [{ vi: "AI", en: "AI" }, "12.C2.1", { vi: "Nhờ AI gợi ý nội dung alt cho ảnh, rồi tự sửa cho đúng với ảnh.", en: "Ask AI to suggest alt text, then correct it to match the picture." }]
          ] } }
      ],
      giang: [["Only use photos and songs you are allowed to use.", "Chỉ dùng ảnh và bài hát em được phép dùng."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["bitmap", "/ˈbɪtmæp/", "ảnh điểm ảnh"],
            ["vector", "/ˈvektə/", "ảnh vectơ"],
            ["alternative text", "/ɔːlˈtɜːnətɪv tekst/", "văn bản thay thế"],
            ["aspect ratio", "/ˈæspekt ˈreɪʃiəʊ/", "tỉ lệ khung hình"],
            ["controls", "/kənˈtrəʊlz/", "thanh điều khiển"],
            ["embed", "/ɪmˈbed/", "nhúng"],
            ["inline frame", "/ˈɪnlaɪn freɪm/", "khung nội tuyến"],
            ["source", "/sɔːs/", "nguồn (tệp nguồn)"]
          ] } }
      ],
      tu: [["embed", "/ɪmˈbed/", "nhúng"], ["ratio", "/ˈreɪʃiəʊ/", "tỉ lệ"]],
      giang: [["Embed: stress on the second syllable, em-BED.", "Embed: nhấn âm thứ hai."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Vì sao xem trên web hứng thú hơn?", en: "Why is it more exciting on the web?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Cùng một nội dung giới thiệu danh lam thắng cảnh, vì sao nhiều người thấy xem trên trang web hứng thú hơn đọc trong sách?", en: "For the same introduction to a famous landscape, why do many people enjoy the web page more than the book?" } }],
          [{ hoi: { cau: { vi: "Điều gì làm trang web hấp dẫn nhất?", en: "What makes the web page most attractive?" }, chon: [{ vi: "Chữ nhiều hơn", en: "More text" }, { vi: "Đa phương tiện: ảnh, âm thanh, video, bản đồ", en: "Multimedia: images, sound, video, maps" }, { vi: "Không có màu", en: "No colours" }], dung: 1, giai: { vi: "Đa phương tiện và tương tác: người xem tự phát, dừng, phóng to, xem thêm.", en: "Multimedia and interaction: viewers play, pause, zoom and explore." } } }]
        ] }
      ],
      giang: [["Discuss with your partner for two minutes.", "Thảo luận với bạn trong hai phút."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["bitmap", "ảnh điểm ảnh"],
          ["vector", "ảnh vectơ"],
          ["alternative text", "văn bản thay thế"],
          ["controls", "thanh điều khiển"],
          ["embed", "nhúng"],
          ["inline frame", "khung nội tuyến"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Định dạng ảnh", en: "Period 1 · 1. Image formats" },
      tieu: { vi: "Các định dạng ảnh trên trang web", en: "Image formats on the web" },
      khoi: [
        { p: { vi: "**Hoạt động 1.** Kể tên các định dạng ảnh em biết, xếp vào hai nhóm: ảnh vectơ và ảnh điểm ảnh.", en: "**Activity 1.** Name the image formats you know and sort them into two groups: vector and bitmap." } },
        { bang: {
          dau: [{ vi: "Định dạng", en: "Format" }, { vi: "Loại", en: "Type" }, { vi: "Thường dùng cho", en: "Often used for" }],
          hang: [
            ["JPEG (.jpg)", { vi: "Điểm ảnh", en: "Bitmap" }, { vi: "Ảnh chụp nhiều màu; nén mạnh, dung lượng nhỏ", en: "Colourful photos; strong compression, small files" }],
            ["PNG (.png)", { vi: "Điểm ảnh", en: "Bitmap" }, { vi: "Biểu tượng, ảnh chụp màn hình; nền trong suốt", en: "Icons, screenshots; transparent background" }],
            ["GIF (.gif)", { vi: "Điểm ảnh", en: "Bitmap" }, { vi: "Ảnh động; tối đa 256 màu", en: "Animations; up to 256 colours" }],
            ["WebP (.webp)", { vi: "Điểm ảnh", en: "Bitmap" }, { vi: "Định dạng mới, nhỏ hơn JPG, PNG", en: "A newer format, smaller than JPG and PNG" }],
            ["SVG (.svg)", { vi: "Vectơ", en: "Vector" }, { vi: "Logo, sơ đồ; phóng to không vỡ nét", en: "Logos, diagrams; sharp at any size" }]
          ] } }
      ],
      giang: [["Zoom into a bitmap and you see squares. A vector stays sharp.", "Phóng to ảnh điểm ảnh sẽ thấy ô vuông. Ảnh vectơ vẫn sắc nét."]],
      hoiGV: [["Which format suits the school logo?", "Định dạng nào hợp với logo trường?", "SVG (hoặc PNG nền trong suốt)."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1. Thẻ img", en: "Period 1 · 1. The img tag" },
      tieu: { vi: "Chèn ảnh bằng thẻ img", en: "Adding images with img" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Thuộc tính", en: "Attribute" }, { vi: "Ý nghĩa", en: "Meaning" }],
            hang: [
              ["src", { vi: "Đường dẫn tới tệp ảnh – bắt buộc", en: "Path to the image file – required" }],
              ["alt", { vi: "Văn bản thay thế: hiện khi ảnh hỏng; phần mềm đọc màn hình đọc cho người khiếm thị", en: "Alternative text: shows when the image breaks; screen readers read it to blind users" }],
              ["width, height", { vi: "Kích thước (pixel); đặt một chiều thì chiều kia tự tính theo tỉ lệ", en: "Size in pixels; set one and the other follows the ratio" }],
              ["title", { vi: "Chú thích khi đưa chuột lên ảnh", en: "A note when the mouse hovers" }]
            ] } }],
          [{ p: { vi: "img là **thẻ rỗng**, không có thẻ đóng.", en: "img is an **empty tag** with no closing tag." } },
          { ma: "<img src=\"hinh/san_truong.jpg\" alt=\"Sân trường giờ ra chơi\" width=\"400\">" },
          { hoi: { cau: { vi: "Thẻ img chỉ chèn được ảnh JPG. Đúng hay sai?", en: "img can only insert JPG images. True or false?" }, chon: [{ vi: "Đúng", en: "True" }, { vi: "Sai", en: "False" }], dung: 1, giai: { vi: "img chèn mọi định dạng trình duyệt hỗ trợ: JPG, PNG, GIF, SVG, WebP…", en: "img shows any format the browser supports: JPG, PNG, GIF, SVG, WebP…" } } }]
        ] }
      ],
      giang: [["Always write alt. It helps blind users and shows when the image breaks.", "Luôn viết alt. Nó giúp người khiếm thị và hiện khi ảnh hỏng."]],
      hoiGV: [["List some reasons an image does not show.", "Kể vài lí do ảnh không hiện.", "Sai đường dẫn hoặc chữ hoa/thường; tệp bị xoá, chưa chép; định dạng không hỗ trợ (.psd); gõ nhầm scr; mất mạng."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Kích thước ảnh theo tỉ lệ (Python)", en: "Image size by ratio (Python)" },
      khoi: [
        { p: { vi: "Gõ kích thước ảnh gốc RỘNGxCAO; sau dấu ; là thuộc tính em định đặt (width=…, height=… hoặc cả hai). Chương trình tính chiều còn lại và báo nếu ảnh bị méo.", en: "Type the original size WIDTHxHEIGHT; after ; write the attributes you plan to set (width=…, height=… or both). The program works out the other side and warns if the image is stretched." } },
        { py: "# Image size: keep the shape of the picture\nsize, show = input(\"Original WxH; display: \").split(\";\")\nw0, h0 = [int(x) for x in size.lower().split(\"x\")]\nattrs = {}\nfor part in show.split():\n    name, value = part.split(\"=\")\n    attrs[name] = int(value)\nprint(\"Original:\", w0, \"x\", h0, \"| ratio W/H =\", round(w0 / h0, 2))\nif \"width\" in attrs and \"height\" in attrs:\n    w, h = attrs[\"width\"], attrs[\"height\"]\n    print(\"You set both:\", w, \"x\", h, \"| ratio =\", round(w / h, 2))\n    if abs(w / h - w0 / h0) > 0.02:\n        print(\"WARNING: the picture will be stretched (distorted).\")\n        print(\"Better: set only width=\" + str(w) + \", the height becomes\", round(w * h0 / w0))\n    else:\n        print(\"OK: same shape as the original.\")\nelif \"width\" in attrs:\n    w = attrs[\"width\"]\n    print(\"Browser works out height =\", round(w * h0 / w0), \"pixels\")\nelif \"height\" in attrs:\n    h = attrs[\"height\"]\n    print(\"Browser works out width =\", round(h * w0 / h0), \"pixels\")", vao: "1200x800; width=400" },
        { p: { vi: "Thử: `1200x800; width=400 height=400` và `720x450; width=600`.", en: "Try: `1200x800; width=400 height=400` and `720x450; width=600`." } }
      ],
      giang: [["Setting both sides with the wrong ratio stretches the photo.", "Đặt cả hai chiều sai tỉ lệ làm ảnh bị méo."]],
      lenh: [["Find the width of an 800 by 600 photo with height 300.", "Tìm chiều rộng của ảnh 800x600 khi height bằng 300."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · 2. Âm thanh và video", en: "Period 1 · 2. Sound and video" },
      tieu: { vi: "Chèn âm thanh và video", en: "Adding sound and video" },
      khoi: [
        { cot: [
          [{ ma: "<audio src=\"am_thanh/quoc_ca.mp3\" controls>\n  Trình duyệt không hỗ trợ thẻ audio.\n</audio>\n<video width=\"480\" height=\"270\" controls muted loop poster=\"hinh/anh_bia.jpg\">\n  <source src=\"video/le_khai_giang.mp4\" type=\"video/mp4\">\n  <source src=\"video/le_khai_giang.webm\" type=\"video/webm\">\n</video>" },
          { p: { vi: "Định dạng phổ biến: âm thanh MP3, WAV, OGG; video MP4, WebM. Nhiều thẻ source: trình duyệt dùng tệp đầu tiên phát được.", en: "Common formats: sound MP3, WAV, OGG; video MP4, WebM. With several source tags, the browser uses the first file it can play." } }],
          [{ bang: {
            dau: [{ vi: "Thuộc tính", en: "Attribute" }, { vi: "Ý nghĩa", en: "Meaning" }],
            hang: [
              ["controls", { vi: "Hiện thanh điều khiển", en: "Shows the control bar" }],
              ["autoplay, muted", { vi: "Tự phát; tắt tiếng (tự phát thường cần muted)", en: "Plays by itself; starts silent (autoplay usually needs muted)" }],
              ["loop", { vi: "Phát lặp lại", en: "Plays again and again" }],
              ["poster", { vi: "Ảnh hiện trước khi phát video", en: "A picture before the video plays" }]
            ] } },
          { hinh: "tin12-bai11/tin12-h11-1.svg", alt: "Kết quả thẻ img, audio và video", chu: { vi: "Hình 11.1. Kết quả thẻ img, audio, video (mô phỏng)", en: "Figure 11.1. img, audio and video on a page (simulated)" } }]
        ] }
      ],
      giang: [["Activity 2: this video is 320 by 240, has controls and starts muted.", "Hoạt động 2: video này 320x240, có controls và tự phát không tiếng."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "SVG là ảnh vectơ, phóng to không vỡ nét.", en: "SVG is a vector image and stays sharp when zoomed.", dung: true },
          { vi: "Thẻ img có thẻ đóng </img>.", en: "img has a closing tag </img>.", dung: false, giai: { vi: "img là thẻ rỗng, không có thẻ đóng.", en: "img is an empty tag with no closing tag." } },
          { vi: "Thiếu controls thì thẻ audio không hiện gì trên trang.", en: "Without controls, audio shows nothing on the page.", dung: true },
          { vi: "Đặt cả width và height bất kì thì ảnh vẫn giữ tỉ lệ.", en: "Any width and height together keep the ratio.", dung: false, giai: { vi: "Sai tỉ lệ thì ảnh bị méo; nên đặt một chiều.", en: "A wrong ratio stretches the image; set just one side." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Khung nội tuyến", en: "Period 2 · 3. Inline frames" },
      tieu: { vi: "Khung nội tuyến iframe", en: "Inline frames with iframe" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Khung nội tuyến** là khung chữ nhật trong trang, hiển thị một trang web khác ngay bên trong trang hiện tại.", en: "An **inline frame** is a box inside the page that shows another web page within the current one." } },
          { bang: {
            dau: [{ vi: "Thuộc tính", en: "Attribute" }, { vi: "Ý nghĩa", en: "Meaning" }],
            hang: [
              ["src", { vi: "Trang hiển thị trong khung", en: "The page shown in the frame" }],
              ["width, height", { vi: "Kích thước (pixel hoặc %)", en: "Size (pixels or %)" }],
              ["name", { vi: "Tên khung; liên kết có target trùng tên mở trang trong khung", en: "Frame name; links with a matching target open inside it" }],
              ["title, allowfullscreen", { vi: "Mô tả khung; cho phép toàn màn hình", en: "Describes the frame; allows full screen" }]
            ] } },
          { ma: "<iframe src=\"https://www.youtube.com/embed/MA_VIDEO\" width=\"560\" height=\"315\" title=\"Video YouTube\" allowfullscreen></iframe>" }],
          [{ hinh: "tin12-bai11/tin12-h11-2.svg", alt: "Liên kết có target trùng tên khung nội tuyến", chu: { vi: "Hình 11.2. target trùng tên khung: trang đích mở trong khung", en: "Figure 11.2. A matching target opens the page inside the frame" } }]
        ] }
      ],
      giang: [["Iframes are used for YouTube videos, Google Maps and Google Forms.", "Khung nội tuyến dùng nhúng video YouTube, Google Maps, Google Forms."]],
      hoiGV: [["Activity 3: when you play a video in a frame, what happens to the rest of the page?", "Hoạt động 3: khi phát video trong khung, phần còn lại của trang thế nào?", "Giữ nguyên; người xem ở lại trang. Nhược điểm: nhiều khung làm trang chậm, nội dung phụ thuộc website khác."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Chọn thẻ cho từng tệp (Python)", en: "Choosing a tag for each file (Python)" },
      khoi: [
        { p: { vi: "Gõ tên tệp hoặc liên kết, cách nhau dấu ;. Chương trình chọn thẻ img, audio, video hay iframe, đổi địa chỉ xem YouTube sang dạng /embed/ và báo định dạng trình duyệt không hiển thị được.", en: "Type file names or links separated by ;. The program picks img, audio, video or iframe, changes a YouTube watch address to the /embed/ form and warns about formats browsers cannot show." } },
        { py: "# Media tag maker: which tag fits each file?\npictures = [\"jpg\", \"jpeg\", \"png\", \"gif\", \"webp\", \"svg\"]\nsounds = [\"mp3\", \"wav\", \"ogg\"]\nvideos = [\"mp4\", \"webm\"]\nline = input(\"Files or links (separate with ;): \")\nfor item in line.split(\";\"):\n    f = item.strip()\n    if f == \"\":\n        continue\n    print(f)\n    if \"youtube.com/watch?v=\" in f:\n        code = f.split(\"v=\")[1].split(\"&\")[0]\n        print('   <iframe src=\"https://www.youtube.com/embed/' + code + '\" title=\"Video\" allowfullscreen></iframe>')\n        print(\"   (YouTube only allows the /embed/ address inside an iframe)\")\n        continue\n    ext = f.rsplit(\".\", 1)[-1].lower()\n    if ext in pictures:\n        print('   <img src=\"' + f + '\" alt=\"describe the picture\" width=\"400\">')\n    elif ext in sounds:\n        print('   <audio src=\"' + f + '\" controls></audio>')\n    elif ext in videos:\n        print('   <video src=\"' + f + '\" width=\"480\" controls></video>')\n    elif ext == \"html\":\n        print('   <iframe src=\"' + f + '\" width=\"600\" height=\"300\"></iframe>')\n    else:\n        print(\"   WARNING: browsers cannot show .\" + ext + \" files. Convert it first.\")", vao: "hinh/san_truong.jpg; am_thanh/quoc_ca.mp3; video/le_khai_giang.mp4; https://www.youtube.com/watch?v=MA_VIDEO; thoi_khoa_bieu.html; hinh/poster.psd" },
        { p: { vi: "Thử thêm tệp của em, ví dụ `hinh/logo.svg; nhac/bai_hat.wav`.", en: "Try your own files, for example `hinh/logo.svg; nhac/bai_hat.wav`." } }
      ],
      giang: [["YouTube only allows the embed address inside an iframe.", "YouTube chỉ cho dùng địa chỉ embed trong iframe."]],
      lenh: [["Write the tags for the files of your club page.", "Viết thẻ cho các tệp của trang câu lạc bộ."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 4. Thực hành · Nhiệm vụ 1", en: "Period 2 · 4. Practice · Task 1" },
      tieu: { vi: "Trang Câu lạc bộ Nhiếp ảnh có ảnh, video, âm thanh", en: "The Photography club page with an image, video and sound" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Chép ảnh vào thư mục hinh, video vào video, âm thanh vào am_thanh.", en: "Copy the image to hinh, the video to video and the sound to am_thanh." },
            { vi: "Chèn ảnh bằng img, chỉ đặt width để ảnh không méo.", en: "Insert the image with img and set only width so it is not stretched." },
            { vi: "Chèn video, âm thanh, đều có controls.", en: "Insert the video and sound, both with controls." },
            { vi: "Lưu nhiep_anh.html, mở trình duyệt, thử phát.", en: "Save nhiep_anh.html, open it and press play." }
          ] }],
          [{ ma: "<h1>Câu lạc bộ Nhiếp ảnh</h1>\n<img src=\"hinh/clb_nhiep_anh.jpg\" alt=\"Thành viên câu lạc bộ chụp ảnh ngoài trời\" width=\"400\">\n<h2>Video giới thiệu</h2>\n<video width=\"400\" height=\"225\" controls>\n  <source src=\"video/gioi_thieu_clb.mp4\" type=\"video/mp4\">\n</video>\n<h2>Bài hát truyền thống</h2>\n<audio src=\"am_thanh/bai_hat_clb.mp3\" controls></audio>" },
          { p: { vi: "Đổi tên tệp trong mã cho khớp với tệp có thật.", en: "Change the file names in the code to match your real files." } }]
        ] }
      ],
      giang: [["File names in the code must match the real files exactly.", "Tên tệp trong mã phải khớp chính xác tệp thật."]],
      lenh: [["Build the photography club page.", "Tạo trang câu lạc bộ nhiếp ảnh."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 4. Thực hành · Nhiệm vụ 2", en: "Period 2 · 4. Practice · Task 2" },
      tieu: { vi: "Trang câu lạc bộ có khung nội tuyến", en: "A club page with an inline frame" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Tạo hai trang con the_thao.html, nghe_thuat.html (dùng lại danh sách ở Bài 9).", en: "Make two sub-pages the_thao.html and nghe_thuat.html (reuse the lists from Lesson 9)." },
            { vi: "Trong trang chính, tạo iframe có name=\"iframe\"; src là trang hiện lúc đầu.", en: "In the main page, make an iframe with name=\"iframe\"; src is the first page shown." },
            { vi: "Tạo hai liên kết có target=\"iframe\" (trùng tên khung).", en: "Make two links with target=\"iframe\" (the frame name)." },
            { vi: "Lưu ba tệp cùng thư mục, mở cau_lac_bo.html, nháy thử.", en: "Save the three files in one folder, open cau_lac_bo.html and test." }
          ] }],
          [{ ma: "<h2>Câu lạc bộ ngoại khoá của trường</h2>\n[<a href=\"the_thao.html\" target=\"iframe\">Câu lạc bộ Thể thao</a>]\n[<a href=\"nghe_thuat.html\" target=\"iframe\">Câu lạc bộ Nghệ thuật</a>]\n<br>\n<iframe name=\"iframe\" src=\"the_thao.html\" width=\"650\" height=\"400\" title=\"Nội dung câu lạc bộ\"></iframe>" },
          { p: { vi: "Tên khung đặt tuỳ ý (ví dụ khung_clb), miễn target ghi đúng tên đó. Trang này dùng lại ở Bài 12.", en: "Any frame name works (for example khung_clb) as long as target uses the same name. This page is reused in Lesson 12." } }]
        ] }
      ],
      giang: [["Click a link: only the frame changes; the heading stays.", "Nháy liên kết: chỉ khung thay đổi, phần đầu trang giữ nguyên."]],
      lenh: [["Build cau_lac_bo.html and test both links.", "Tạo cau_lac_bo.html và thử hai liên kết."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Lỗi thường gặp – Luyện tập", en: "Period 2 · Common mistakes and practice" },
      tieu: { vi: "Lỗi thường gặp và luyện tập", en: "Common mistakes and practice" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Gõ nhầm scr thay cho src, with thay cho width: trình duyệt bỏ qua.", en: "Typing scr for src or with for width: the browser ignores it." },
            { vi: "Đặt cả width và height sai tỉ lệ: ảnh méo.", en: "Width and height with the wrong ratio: a stretched image." },
            { vi: "Quên controls: không có nút phát.", en: "No controls: no play button." },
            { vi: "Dùng địa chỉ watch?v= của YouTube trong iframe: không hiện; phải dùng /embed/.", en: "A YouTube watch?v= address in an iframe: it does not show; use /embed/." },
            { vi: "target khác name của iframe: trang mở ở thẻ mới.", en: "A target that differs from the iframe name: the page opens in a new tab." }
          ] }],
          [{ p: { vi: "**Luyện tập 1.** Ảnh gốc 720 × 450 pixel, chèn với width=\"600\". Ảnh hiển thị kích thước bao nhiêu?", en: "**Practice 1.** An image is 720 x 450 pixels, inserted with width=\"600\". What size does it show?" } },
          { p: { vi: "Chiều cao = 450 × 600 : 720 = **375** pixel → 600 × 375.", en: "Height = 450 x 600 / 720 = **375** pixels → 600 x 375." } },
          { p: { vi: "**Luyện tập 2.** Chèn thêm ảnh của em vào trang giới thiệu bản thân (Bài 10), mỗi ảnh có alt.", en: "**Practice 2.** Add your own photos to the about-me page (Lesson 10), each with alt text." } }]
        ] }
      ],
      giang: [["Check the spelling of every attribute: src, width, controls.", "Kiểm tra chính tả mọi thuộc tính: src, width, controls."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể ba định dạng ảnh điểm ảnh và một định dạng ảnh vectơ.", en: "Name three bitmap formats and one vector format." }, dap: { vi: "JPG, PNG, GIF; SVG.", en: "JPG, PNG, GIF; SVG." } },
          { cau: { vi: "Thuộc tính alt dùng để làm gì?", en: "What is alt for?" }, dap: { vi: "Văn bản thay thế khi ảnh không tải được, được đọc cho người khiếm thị.", en: "Text shown when the image fails, read aloud to blind users." } },
          { cau: { vi: "Thuộc tính poster dùng cho thẻ nào?", en: "Which tag uses poster?" }, chon: [{ vi: "audio", en: "audio" }, { vi: "video", en: "video" }, { vi: "img", en: "img" }], dung: 1, dap: { vi: "video: ảnh hiện trước khi phát.", en: "video: the picture before it plays." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Ảnh 800 × 600, chèn với height=\"300\". Chiều rộng bao nhiêu?", en: "An 800 x 600 image with height=\"300\". What is the width?" }, dap: { vi: "400 pixel.", en: "400 pixels." } },
          { cau: { vi: "Mở tin_tuc.html trong khung name=\"khung\" viết liên kết thế nào?", en: "How do you open tin_tuc.html in the frame named khung?" }, dap: { vi: "<a href=\"tin_tuc.html\" target=\"khung\">Tin tức</a>", en: "<a href=\"tin_tuc.html\" target=\"khung\">News</a>" } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "MEDIA", hang: [
          { dap: "MUTED", vt: 0, goiY: { vi: "Thuộc tính tắt tiếng lúc bắt đầu.", en: "The attribute that starts silent." } },
          { dap: "SOURCE", vt: 5, goiY: { vi: "Thẻ khai báo một tệp cho audio, video.", en: "The tag that gives one file for audio or video." } },
          { dap: "VIDEO", vt: 2, goiY: { vi: "Thẻ chèn phim.", en: "The tag for films." } },
          { dap: "BITMAP", vt: 1, goiY: { vi: "Loại ảnh lưu từng điểm ảnh.", en: "Images that store each pixel." } },
          { dap: "IFRAME", vt: 3, goiY: { vi: "Thẻ tạo khung nội tuyến.", en: "The tag for an inline frame." } }
        ], loiKet: { vi: "MEDIA – đa phương tiện làm trang web sinh động.", en: "MEDIA – multimedia makes web pages lively." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "<img src alt width height> là thẻ rỗng; chỉ đặt một chiều để ảnh giữ tỉ lệ.", en: "<img src alt width height> is an empty tag; set one side to keep the ratio." },
          { vi: "<audio>, <video> cần controls; autoplay thường kèm muted; <source> khai báo nhiều định dạng.", en: "<audio> and <video> need controls; autoplay usually needs muted; <source> lists several formats." },
          { vi: "<iframe src name> hiện trang khác trong trang; <a target=\"tên khung\"> mở trang trong khung.", en: "<iframe src name> shows another page inside; <a target=\"frame name\"> opens a page in it." }
        ] },
        { so: [
          { vi: "Vận dụng: trên YouTube chọn Chia sẻ → Nhúng, dán khung bài hát yêu thích vào trang giới thiệu bản thân.", en: "Application: on YouTube choose Share → Embed and paste your favourite song into the about-me page." },
          { vi: "Làm đề luyện tập Bài 11 trên Góc Lý Tin.", en: "Do the Lesson 11 practice test on Goc Ly Tin." },
          { vi: "Chuẩn bị Bài 12. Tạo biểu mẫu.", en: "Prepare for Lesson 12. Making forms." }
        ] }
      ],
      giang: [["Opened from your disk, some YouTube videos may not play; online they work.", "Mở từ ổ đĩa, vài video YouTube có thể không phát; đưa lên mạng thì phát được."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 12. Tạo biểu mẫu.", en: "See you in Lesson 12. Making forms." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Which introduction is more interesting, text only or text with photos and video?", "Bài giới thiệu nào hấp dẫn hơn, chỉ chữ hay có ảnh và video?", "With photos and video (có ảnh, video)."]]}, "7": {"g": [["JPG is good for photos; PNG is good for pictures with sharp edges or transparency.", "JPG hợp với ảnh chụp; PNG hợp với hình có nét sắc hoặc nền trong suốt."]], "t": [["format", "/ˈfɔːmæt/", "định dạng"], ["transparent", "/trænsˈpærənt/", "trong suốt"]]}, "8": {"g": [["The img tag needs src for the path and alt for a short description.", "Thẻ img cần src để chỉ đường dẫn và alt để mô tả ngắn."]], "q": [["Why should we always write alt?", "Vì sao luôn nên viết alt?", "It shows if the image cannot load and helps blind users (hiện khi ảnh lỗi, giúp người khiếm thị)."]], "t": [["source (src)", "/sɔːs/", "nguồn"], ["alternative text", "/ɔːlˈtɜːnətɪv tekst/", "văn bản thay thế"]]}, "9": {"q": [["If you set only the width, what happens to the height?", "Nếu chỉ đặt chiều rộng thì chiều cao thế nào?", "It changes by the same ratio (tự đổi theo tỉ lệ)."]], "t": [["ratio", "/ˈreɪʃiəʊ/", "tỉ lệ"]]}, "10": {"g": [["The controls attribute shows play and pause buttons.", "Thuộc tính controls hiện nút phát và dừng."]], "t": [["audio", "/ˈɔːdiəʊ/", "âm thanh"], ["controls", "/kənˈtrəʊlz/", "nút điều khiển"]], "m": "Nhắc HS chỉ dùng video, nhạc được phép sử dụng để tránh vi phạm bản quyền."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["An iframe shows another web page inside your page, such as a YouTube video or a map.", "iframe hiện một trang web khác trong trang của em, như video YouTube hay bản đồ."]], "t": [["inline frame", "/ˈɪnlaɪn freɪm/", "khung nội tuyến"], ["embed", "/ɪmˈbed/", "nhúng"]]}, "13": {"m": "Cho HS nhập tên tệp .mp3, .mp4, .png và một link YouTube để thấy chương trình chọn thẻ."}, "14": {"l": [["Put each file in the right folder before you write the code.", "Đặt từng tệp vào đúng thư mục trước khi viết mã."]], "m": "Kiểm tra đường dẫn tương đối nếu ảnh không hiện; đây là lỗi hay gặp nhất."}, "15": {"l": [["Click each link and check that the page opens in the frame.", "Bấm từng liên kết, kiểm tra trang mở trong khung."]]}, "16": {"q": [["The image does not appear. What do you check first?", "Ảnh không hiện. Em kiểm tra gì trước?", "The src spelling and the path (cách viết src và đường dẫn)."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["Which tag adds a video to a page?", "Thẻ nào thêm video vào trang?", "video, with src and controls."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
