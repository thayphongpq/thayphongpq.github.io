/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 10. Tạo liên kết · Chủ đề 4 · 2 tiết (PPCT 1LT + 1TH: tiết 1 lí thuyết, tiết 2 thực hành)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai10.html (theo SGK Tin học 12 KNTT, tr. 57–61); PPCT Tin học 12 của tổ (AI 12.C2.1; PPCT không ghi mã năng lực số).
   Chưa đối chiếu với tệp PowerPoint Bài 10 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: phần thực hành (CLB.html, thong_tin.html) do trang tóm tắt soạn theo yêu cầu SGK, các bước có thể khác SGK;
   rel="noopener" và thuộc tính download là phần mở rộng; slide AI là phần mở rộng theo mã 12.C2.1; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải.
   Hai chương trình Python tự viết, chỉ để minh hoạ: tính đường dẫn tương đối từ trang này tới tệp kia; phân loại từng href và báo lỗi thường gặp.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai10/. */
window.BAI_GIANG = {
  ma: "tin12-bai10",
  tieuDe: { vi: "Bài 10. Tạo liên kết", en: "Lesson 10. Making links" },
  tomTat: "../tin-hoc/tin12-bai10.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · PPCT: 1 tiết lí thuyết + 1 tiết thực hành",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Notepad++ (hoặc Visual Studio Code), trình duyệt và Internet; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A lab with Notepad++ (or Visual Studio Code), a browser and the Internet; TV (or projector); this bilingual slideshow." },
        { vi: "Cây thư mục website_clb in sẵn; phiếu từ vựng và Worksheet 10 (Phụ lục 2, 3).", en: "A printed website_clb folder tree; the vocabulary handout and Worksheet 10 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi; tệp danh_sach_clb.html của Bài 9.", en: "Informatics 12 textbook (Applied Informatics), notebook; danh_sach_clb.html from Lesson 9." },
        { vi: "Ôn danh sách ul, ol và thuộc tính id.", en: "Revise ul and ol lists and the id attribute." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: thẻ a (anchor), href (hypertext reference), URL và các giá trị target đều là tiếng Anh, nên dạy được nhiều bằng tiếng Anh; bảng từ (slide 4), Worksheet 10. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên đầy đủ bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 3: the a tag (anchor), href (hypertext reference), URL and the target values are all English, so much can be taught in English; word list (slide 4), Worksheet 10. New classes: Level 2 – teach in Vietnamese and read full names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 10; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "hypertext", am: "/ˈhaɪpətekst/", nghia: "siêu văn bản", cau: "A web page is a hypertext document." },
        { tu: "hyperlink", am: "/ˈhaɪpəlɪŋk/", nghia: "siêu liên kết", cau: "Click the hyperlink to open the page." },
        { tu: "URL", am: "/ˌjuː ɑːr ˈel/", nghia: "đường dẫn, địa chỉ tài nguyên", cau: "Copy the URL from the address bar." },
        { tu: "absolute path", am: "/ˈæbsəluːt pɑːθ/", nghia: "đường dẫn tuyệt đối", cau: "An absolute path starts with https://." },
        { tu: "relative path", am: "/ˈrelətɪv pɑːθ/", nghia: "đường dẫn tương đối", cau: "Use a relative path inside your website." },
        { tu: "anchor", am: "/ˈæŋkə/", nghia: "mỏ neo (thẻ a)", cau: "The a tag is called an anchor." },
        { tu: "domain", am: "/dəˈmeɪn/", nghia: "tên miền", cau: "The domain is vi.wikipedia.org." },
        { tu: "target", am: "/ˈtɑːɡɪt/", nghia: "đích, nơi mở", cau: "Set the target to _blank." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Phân biệt đường dẫn", en: "Telling paths apart" }, mau: ["This is an absolute path because it has a protocol and a domain.", "This is a relative path; it starts from the current page."] },
          { chucNang: { vi: "Mô tả liên kết", en: "Describing a link" }, mau: ["This link opens Wikipedia in a new tab.", "This link jumps to the section with id lich."] },
          { chucNang: { vi: "Chỉ đường trong thư mục", en: "Giving directions in folders" }, mau: ["Go up one level, then into the folder bai_tap.", "The file is in the same folder."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc URL, khi đọc kết quả hai chương trình và khi chỉ đường giữa các thư mục.", en: "Ss use English when they read URLs and program results, and when they give directions between folders." }
      },
      c4: {
        content: { vi: "Siêu văn bản, URL; đường dẫn tuyệt đối, tương đối (cùng thư mục, thư mục con, ../); thẻ a, href, target; liên kết tới trang, vị trí trong trang (id, #), thư điện tử (mailto), tệp tải về, hình ảnh.", en: "Hypertext, URLs; absolute and relative paths (same folder, sub-folder, ../); the a tag, href, target; links to pages, positions (id, #), email (mailto), downloads and images." },
        communication: { vi: "Dùng mẫu câu ở mục b để phân biệt đường dẫn, mô tả liên kết và chỉ đường.", en: "Use the frames in b) to tell paths apart, describe links and give directions." },
        cognition: { vi: "Lần theo cây thư mục để viết đường dẫn tương đối; tìm lỗi liên kết hỏng.", en: "Trace the folder tree to write relative paths; find broken links." },
        culture: { vi: "Website câu lạc bộ của trường; môn võ Vovinam của Việt Nam.", en: "A school club website; Vovinam, a Vietnamese martial art." }
      },
      phieu: {
        tomTat: [
          "Hypertext holds many kinds of data and links to other hypertexts; a web page is hypertext written in HTML.",
          "URL = protocol + domain + path to the file. An absolute path is complete; a relative path starts from the current page.",
          "Relative paths: file.html (same folder), folder/file.html (sub-folder), ../file.html (parent folder).",
          "<a href=\"...\" target=\"...\">text</a>; target _self is the default, _blank opens a new tab; href=\"#id\" jumps inside the page; mailto: opens email."
        ],
        viDu: {
          de: "The page bai_tap/bai_tap_1.html needs a link back to index.html in the site folder. What is the href?",
          buoc: [
            "Step 1 – The current page is in the folder bai_tap; index.html is in the site folder.",
            "Step 2 – Go up one level with ../ to reach the site folder.",
            "Step 3 – Add the file name: href=\"../index.html\"."
          ]
        },
        cau: [
          { loai: "chon", de: "Which href is an absolute path?", chon: ["thong_tin.html", "../index.html", "https://google.com", "#lich"], dung: 2, dap: "C. It has a protocol (https) and a domain." },
          { loai: "ghep", de: "Match each href with what it does.", cap: [["#lich", "tới vị trí trong trang"], ["mailto:clb@example.com", "mở thư điện tử"], ["../index.html", "lên thư mục cha"], ["target=\"_blank\"", "mở thẻ mới"]], dap: "1 – tới vị trí trong trang; 2 – mở thư điện tử; 3 – lên thư mục cha; 4 – mở thẻ mới." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "href=\"www.google.com\" opens Google.", dung: false }, { en: "The target element of href=\"#top\" needs id=\"top\".", dung: true }, { en: "_self is the default target.", dung: true }, { en: "A path like C:/Users/thong_tin.html works on every computer.", dung: false }], dap: "F – T – T – F." },
          { loai: "tinh", de: "A page is in a/b/page.html and the target is in the site folder. How many ../ do you need?", dap: "Two: ../../target.html." },
          { loai: "giaiThich", de: "Explain in English why a website should use relative paths for its own pages.", dap: "Relative paths do not depend on the computer or the domain, so the links still work when the folder is moved or put online." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 10; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Phân biệt được đường dẫn tuyệt đối và tương đối.", en: "Tells absolute and relative paths apart." },
          { vi: "Viết đúng đường dẫn tương đối tới tệp ở cùng thư mục, thư mục con, thư mục cha.", en: "Writes correct relative paths to files in the same folder, a sub-folder and the parent folder." },
          { vi: "Tạo được liên kết tới trang khác, vị trí trong trang, thư điện tử.", en: "Makes links to other pages, positions in a page and email." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng absolute, relative, go up one level.", en: "Uses absolute, relative and go up one level correctly." },
          { vi: "Đọc đúng anchor, hypertext reference, URL.", en: "Says anchor, hypertext reference and URL correctly." }
        ],
        exit: [
          { vi: "Viết liên kết mở trang https://vnexpress.net ở thẻ mới.", en: "Write a link that opens https://vnexpress.net in a new tab." },
          { vi: "Viết liên kết từ trang thong_tin.html quay về CLB.html (cùng thư mục).", en: "Write a link from thong_tin.html back to CLB.html (same folder)." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: đọc trang web khác đọc sách thế nào?", en: "Warm-up: how is reading the web different from reading a book?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy vai trò của liên kết.", en: "Know the objectives; meet the key words; see the role of links." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What can a web page do that a book cannot?", "Trang web làm được gì mà sách không làm được?"]] },
          thucHien: { vi: "Cặp đôi thảo luận; chơi ghép thẻ.", en: "Pairs discuss; they play the matching game.", noi: [["We can click a link and go to another page.", "Có thể nháy liên kết để sang trang khác."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["The most important difference is interaction.", "Điểm khác quan trọng nhất là tính tương tác."]] },
          ketLuan: { vi: "GV dẫn vào siêu văn bản.", en: "T leads in to hypertext.", noi: [["Links make the web a web.", "Liên kết làm nên mạng lưới web."]] }
        } },
      { ten: { vi: "Siêu văn bản, đường dẫn; thẻ a", en: "Hypertext, paths; the a tag" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Hiểu siêu văn bản, URL; phân biệt đường dẫn tuyệt đối, tương đối; biết cú pháp thẻ a.", en: "Understand hypertext and URLs; tell absolute and relative paths apart; know the a tag syntax." },
        noiDung: { vi: "Hoạt động 1; URL; đường dẫn tuyệt đối, tương đối; chương trình tính đường dẫn; thẻ a, href, target.", en: "Activity 1; URLs; absolute and relative paths; the path program; the a tag, href and target." },
        sanPham: { vi: "Đáp án Hoạt động 1; các đường dẫn tương đối tự viết.", en: "Activity 1 answers; self-written relative paths." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu Hoạt động 1, giảng URL (slide 7), đường dẫn (slide 8), chạy chương trình (slide 9), thẻ a (slide 10).", en: "T sets Activity 1, explains URLs (slide 7) and paths (slide 8), runs the program (slide 9) and explains the a tag (slide 10).", noi: [["A URL has a protocol, a domain and a path.", "URL gồm giao thức, tên miền và đường dẫn."]] },
          thucHien: { vi: "HS phân loại đường dẫn, lần cây thư mục viết đường dẫn tương đối.", en: "Ss classify paths and trace the folder tree to write relative paths.", noi: [["Go up one level, then into bai_tap.", "Lên một cấp rồi vào bai_tap."]] },
          baoCao: { vi: "HS trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Ss present; the class plays true/false (slide 11).", noi: [["This is a relative path because it has no domain.", "Đây là đường dẫn tương đối vì không có tên miền."]] },
          ketLuan: { vi: "GV chốt hai loại đường dẫn và thẻ a.", en: "T sums up the two kinds of path and the a tag.", noi: [["Inside your site, use relative paths.", "Trong website của mình, dùng đường dẫn tương đối."]] }
        } },
      { ten: { vi: "Các loại liên kết; thực hành Nhiệm vụ 1, 2", en: "Kinds of links; Tasks 1 and 2" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Tạo liên kết tới trang, vị trí trong trang, thư điện tử, tệp; làm website câu lạc bộ hai trang.", en: "Make links to pages, positions, email and files; build a two-page club website." },
        noiDung: { vi: "Các loại liên kết, id; chương trình kiểm tra liên kết; Nhiệm vụ 1; Nhiệm vụ 2; lỗi thường gặp, luyện tập.", en: "Kinds of links, id; the link checker; Task 1; Task 2; common mistakes and practice." },
        sanPham: { vi: "Thư mục website_clb với CLB.html và thong_tin.html.", en: "The website_clb folder with CLB.html and thong_tin.html." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng các loại liên kết (slide 12), chạy chương trình (slide 13), giao Nhiệm vụ 1 (slide 14), Nhiệm vụ 2 (slide 15), luyện tập (slide 16).", en: "T explains the kinds of links (slide 12), runs the checker (slide 13) and sets Task 1 (slide 14), Task 2 (slide 15) and practice (slide 16).", noi: [["This link jumps to the section with id lich.", "Liên kết này chuyển tới phần có id lich."]] },
          thucHien: { vi: "HS làm hai nhiệm vụ, nháy thử từng liên kết.", en: "Ss do both tasks and test every link.", noi: [["This link opens Wikipedia in a new tab.", "Liên kết này mở Wikipedia ở thẻ mới."]] },
          baoCao: { vi: "Vài HS chiếu website.", en: "Some Ss show their websites.", noi: [["My table of contents has two links.", "Mục lục của em có hai liên kết."]] },
          ketLuan: { vi: "GV chốt cách kiểm tra liên kết hỏng.", en: "T sums up how to check broken links.", noi: [["Check the hash sign and the id spelling.", "Kiểm tra dấu # và cách viết id."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ ANCHOR.", en: "A 6-box game; the ANCHOR crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá ANCHOR.", en: "Mystery box answers; the keyword ANCHOR." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; trang giới thiệu bản thân có liên kết; chuẩn bị Bài 11.", en: "Key points; an about-me page with links; preparing for Lesson 11." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 11 (slide 20).", en: "T comments and asks Ss to prepare Lesson 11 (slide 20).", noi: [["Next lesson we add pictures, sound and video.", "Bài sau ta chèn hình, âm thanh và video."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính", en: "Topic 4. Solving problems with the help of computers" },
      tieu: { vi: "Bài 10. Tạo liên kết", en: "Lesson 10. Making links" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (1 lí thuyết + 1 thực hành)", en: "Time: 2 periods (1 theory + 1 practice)" } }
      ],
      giang: [
        ["Good morning, class. One click takes us anywhere on the web.", "Chào cả lớp. Một cú nháy chuột đưa ta tới bất cứ đâu trên web."],
        ["Today we learn how to make those links.", "Hôm nay ta học cách tạo các liên kết đó."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Hiểu khái niệm siêu văn bản, đường dẫn (URL); phân biệt đường dẫn tuyệt đối và đường dẫn tương đối.", en: "Understand hypertext and paths (URLs); tell absolute and relative paths apart." },
          { vi: "Tạo được liên kết bằng thẻ a với href, target: tới trang khác, vị trí trong trang, thư điện tử, tệp tải về.", en: "Make links with the a tag, href and target: to other pages, positions in a page, email and downloads." }
        ] }
      ],
      giang: [["By the end, your club pages will link to each other.", "Cuối bài, các trang câu lạc bộ của em sẽ liên kết với nhau."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Đọc hiểu URL, nhận ra liên kết lạ trước khi nháy.", en: "Read URLs and spot strange links before you click." }],
            [{ vi: "AI", en: "AI" }, "12.C2.1", { vi: "Nhờ AI viết mục lục có liên kết, rồi tự kiểm tra id và đường dẫn.", en: "Ask AI for a linked table of contents, then check the ids and paths yourself." }]
          ] } }
      ],
      giang: [["Always read the domain of a link before you click it.", "Luôn đọc tên miền của liên kết trước khi nháy."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["hypertext", "/ˈhaɪpətekst/", "siêu văn bản"],
            ["hyperlink", "/ˈhaɪpəlɪŋk/", "siêu liên kết"],
            ["URL", "/ˌjuː ɑːr ˈel/", { vi: "đường dẫn, địa chỉ tài nguyên", en: "address of a resource" }],
            ["absolute path", "/ˈæbsəluːt pɑːθ/", "đường dẫn tuyệt đối"],
            ["relative path", "/ˈrelətɪv pɑːθ/", "đường dẫn tương đối"],
            ["anchor", "/ˈæŋkə/", "mỏ neo (thẻ a)"],
            ["domain", "/dəˈmeɪn/", "tên miền"],
            ["target", "/ˈtɑːɡɪt/", "đích, nơi mở"]
          ] } }
      ],
      tu: [["anchor", "/ˈæŋkə/", "mỏ neo"], ["domain", "/dəˈmeɪn/", "tên miền"]],
      giang: [["Anchor: the ch sounds like k.", "Anchor: ch đọc như k."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Đọc trang web khác đọc sách thế nào?", en: "How is reading a web page different from a book?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Em hãy nêu những điểm khác biệt khi đọc thông tin trên trang web so với sách, báo giấy. Điểm nào quan trọng nhất?", en: "List the differences between reading a web page and a paper book or newspaper. Which one matters most?" } },
          { ds: [
            { vi: "Hình động, âm thanh, video", en: "Animations, sound, video" },
            { vi: "Cập nhật thường xuyên, tìm kiếm nhanh", en: "Frequent updates, fast search" },
            { vi: "Bình luận, chia sẻ", en: "Comments and sharing" }
          ] }],
          [{ hoi: { cau: { vi: "Điểm khác biệt nào làm nên “mạng lưới” web?", en: "Which difference makes the web a “web”?" }, chon: [{ vi: "Chữ có màu", en: "Coloured text" }, { vi: "Liên kết tới nội dung khác", en: "Links to other content" }, { vi: "Cỡ chữ lớn", en: "Large font" }], dung: 1, giai: { vi: "Nháy một liên kết là chuyển ngay tới trang khác, kể cả ở máy chủ bên kia Trái Đất.", en: "One click on a link takes you to another page, even on a server across the world." } } }]
        ] }
      ],
      giang: [["Discuss with your partner for two minutes.", "Thảo luận với bạn trong hai phút."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["hypertext", "siêu văn bản"],
          ["hyperlink", "siêu liên kết"],
          ["absolute path", "đường dẫn tuyệt đối"],
          ["relative path", "đường dẫn tương đối"],
          ["domain", "tên miền"],
          ["target", "nơi mở trang đích"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Siêu văn bản và URL", en: "Period 1 · 1. Hypertext and URLs" },
      tieu: { vi: "Siêu văn bản và đường dẫn (URL)", en: "Hypertext and paths (URLs)" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Hoạt động 1.** Tệp .docx có thể là siêu văn bản, tệp .txt thì không. Vì sao?", en: "**Activity 1.** A .docx file can be hypertext, but a .txt file cannot. Why?" } },
          { p: { vi: "**Siêu văn bản** (hypertext) chứa nhiều dạng dữ liệu (chữ, hình, âm thanh, video…) và các **liên kết** tới siêu văn bản khác. Trang web là siêu văn bản viết bằng HTML.", en: "**Hypertext** holds many kinds of data (text, images, sound, video…) and **links** to other hypertexts. A web page is hypertext written in HTML." } },
          { p: { vi: "**URL** (Uniform Resource Locator) là địa chỉ của một tài nguyên: giao thức + tên miền + đường dẫn tới tệp.", en: "A **URL** (Uniform Resource Locator) is the address of a resource: protocol + domain + path to the file." } }],
          [{ hinh: "tin12-bai10/tin12-h10-1.svg", alt: "Cấu trúc một URL gồm giao thức, tên miền, đường dẫn", chu: { vi: "Hình 10.1. Cấu trúc một URL; đường dẫn tuyệt đối và tương đối", en: "Figure 10.1. The parts of a URL; absolute and relative paths" } }]
        ] }
      ],
      giang: [["A .txt file has plain characters only, no links. A .docx file can have links.", "Tệp .txt chỉ có kí tự thuần, không có liên kết. Tệp .docx có thể có liên kết."]],
      hoiGV: [["In https://vi.wikipedia.org/wiki/HTML, what is the domain?", "Trong https://vi.wikipedia.org/wiki/HTML, đâu là tên miền?", "vi.wikipedia.org; giao thức là https, đường dẫn là /wiki/HTML."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1. Đường dẫn tuyệt đối, tương đối", en: "Period 1 · 1. Absolute and relative paths" },
      tieu: { vi: "Đường dẫn tuyệt đối và đường dẫn tương đối", en: "Absolute and relative paths" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Loại", en: "Kind" }, { vi: "Đặc điểm", en: "Feature" }, { vi: "Ví dụ", en: "Example" }],
            hang: [
              [{ vi: "Tuyệt đối", en: "Absolute" }, { vi: "Đầy đủ giao thức, tên miền, đường dẫn; dùng cho website khác", en: "Full protocol, domain and path; for other websites" }, "https://vi.wikipedia.org/wiki/HTML"],
              [{ vi: "Tương đối", en: "Relative" }, { vi: "Tính từ trang hiện tại; dùng trong cùng website", en: "Starts from the current page; for the same website" }, "thong_tin.html, ../index.html"]
            ] } },
          { ds: [
            { vi: "`ten_tep.html`: cùng thư mục;", en: "`file.html`: same folder;" },
            { vi: "`thu_muc/ten_tep.html`: thư mục con;", en: "`folder/file.html`: a sub-folder;" },
            { vi: "`../ten_tep.html`: thư mục cha (lùi một cấp); `../../` lùi hai cấp.", en: "`../file.html`: the parent folder (one level up); `../../` goes up two levels." }
          ] }],
          [{ hinh: "tin12-bai10/tin12-h10-2.svg", alt: "Cây thư mục minh hoạ đường dẫn tương đối", chu: { vi: "Hình 10.2. Đường dẫn tương đối trong một website", en: "Figure 10.2. Relative paths in a website" } },
          { hoi: { cau: { vi: "html/cach_tao_lien_ket.html là loại đường dẫn nào?", en: "What kind of path is html/cach_tao_lien_ket.html?" }, chon: [{ vi: "Tuyệt đối", en: "Absolute" }, { vi: "Tương đối", en: "Relative" }], dung: 1, giai: { vi: "Không có giao thức và tên miền; tệp nằm trong thư mục con html.", en: "It has no protocol or domain; the file is in the sub-folder html." } } }]
        ] }
      ],
      giang: [["href=\"mail.google.com/mail\" without https:// is treated as a relative path.", "href=\"mail.google.com/mail\" thiếu https:// bị hiểu là đường dẫn tương đối."]],
      hoiGV: [["Why should a website use relative paths for its own pages?", "Vì sao website nên dùng đường dẫn tương đối cho các trang của mình?", "Chuyển cả thư mục sang máy khác hoặc đưa lên mạng thì liên kết vẫn đúng."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Tính đường dẫn tương đối (Python)", en: "Working out a relative path (Python)" },
      khoi: [
        { p: { vi: "Gõ trang hiện tại; tệp đích (tính từ thư mục website, dùng dấu /). Chương trình so sánh hai thư mục, đếm số cấp cần lùi rồi in thẻ a.", en: "Type the current page; the target file (from the site folder, with /). The program compares the folders, counts the levels to go up and prints the a tag." } },
        { py: "# Relative path builder: how do I link from one page to another?\nstart, target = input(\"From page; to file: \").split(\";\")\nstart = start.strip().split(\"/\")\ntarget = target.strip().split(\"/\")\nhere = start[:-1]          # folders of the current page\nthere = target[:-1]        # folders of the target file\nsame = 0\nwhile same < len(here) and same < len(there) and here[same] == there[same]:\n    same += 1\nups = len(here) - same\ndowns = there[same:]\nprint(\"Current page is in:\", \"/\".join(here) or \"(site folder)\")\nprint(\"Target file is in: \", \"/\".join(there) or \"(site folder)\")\nprint(\"Go up\", ups, \"level(s), then into:\", \"/\".join(downs) or \"(nothing)\")\nhref = \"../\" * ups + \"/\".join(downs + [target[-1]])\nprint('Use: <a href=\"' + href + '\">...</a>')", vao: "bai_tap/bai_tap_1.html; index.html" },
        { p: { vi: "Thử: `bai_tap/bai_tap_1.html; anh/the_thao/bong_da.jpg` và `CLB.html; thong_tin.html`.", en: "Try: `bai_tap/bai_tap_1.html; anh/the_thao/bong_da.jpg` and `CLB.html; thong_tin.html`." } }
      ],
      giang: [["Each ../ goes up one folder.", "Mỗi ../ lùi lên một thư mục."]],
      lenh: [["Find the path from a/b/page.html to logo.png in the site folder.", "Tìm đường dẫn từ a/b/page.html tới logo.png ở thư mục website."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · 2. Thẻ a", en: "Period 1 · 2. The a tag" },
      tieu: { vi: "Tạo liên kết bằng thẻ a", en: "Making links with the a tag" },
      khoi: [
        { cot: [
          [{ ma: "<a href=\"đường dẫn tới đích\" target=\"nơi mở\">nội dung hiển thị</a>" },
          { ds: [
            { vi: "a = anchor (mỏ neo); nội dung giữa hai thẻ (chữ, hình) là phần nháy chuột.", en: "a = anchor; the content between the tags (text, image) is what users click." },
            { vi: "href (hypertext reference): đường dẫn tới đích.", en: "href (hypertext reference): the path to the target." }
          ] },
          { ma: "<a href=\"https://www.w3schools.com\" target=\"_blank\">Học HTML trên W3Schools</a>" }],
          [{ bang: {
            dau: [{ vi: "target", en: "target" }, { vi: "Mở trang đích ở đâu", en: "Where the page opens" }],
            hang: [
              ["_self", { vi: "Cửa sổ, thẻ hiện tại (mặc định)", en: "The current window or tab (default)" }],
              ["_blank", { vi: "Cửa sổ hoặc thẻ mới", en: "A new window or tab" }],
              ["_parent", { vi: "Khung cha của khung chứa liên kết", en: "The parent frame" }],
              ["_top", { vi: "Toàn bộ cửa sổ, bỏ mọi khung", en: "The whole window, no frames" }],
              [{ vi: "tên khung", en: "frame name" }, { vi: "Khung iframe có tên đó (Bài 11)", en: "The iframe with that name (Lesson 11)" }]
            ] } }]
        ] }
      ],
      giang: [["Without target, the page opens in the same tab.", "Không ghi target thì trang mở ngay ở thẻ hiện tại."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Trang web là một siêu văn bản.", en: "A web page is a hypertext document.", dung: true },
          { vi: "https://google.com là đường dẫn tương đối.", en: "https://google.com is a relative path.", dung: false, giai: { vi: "Có giao thức và tên miền nên là đường dẫn tuyệt đối.", en: "It has a protocol and a domain, so it is absolute." } },
          { vi: "../index.html chỉ tệp ở thư mục cha.", en: "../index.html points to a file in the parent folder.", dung: true },
          { vi: "target=\"_self\" mở trang ở thẻ mới.", en: "target=\"_self\" opens the page in a new tab.", dung: false, giai: { vi: "_blank mới mở thẻ mới; _self mở ngay thẻ hiện tại.", en: "_blank opens a new tab; _self uses the current tab." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Các loại liên kết", en: "Period 2 · 2. Kinds of links" },
      tieu: { vi: "Các loại liên kết thường dùng", en: "Common kinds of links" },
      khoi: [
        { cot: [
          [{ ma: "<a href=\"https://vi.wikipedia.org/wiki/HTML\">Bài viết về HTML</a>\n<a href=\"thong_tin.html\">Thông tin câu lạc bộ</a>\n<a href=\"#lich\">Xem lịch hoạt động</a>\n<h2 id=\"lich\">Lịch hoạt động</h2>\n<a href=\"thong_tin.html#lien_he\">Liên hệ</a>\n<a href=\"mailto:clb.tinhoc@example.com\">Gửi thư</a>\n<a href=\"tai_lieu/noi_quy.pdf\" download>Tải nội quy</a>\n<a href=\"index.html\"><img src=\"logo.png\" alt=\"Về trang chủ\"></a>" }],
          [{ ds: [
            { vi: "Tới website khác (tuyệt đối), tới trang trong website (tương đối).", en: "To another website (absolute); to a page in the site (relative)." },
            { vi: "Tới vị trí trong trang: đích có `id`, href ghi `#id`; `href=\"#\"` về đầu trang.", en: "To a position: the target has an `id`, href is `#id`; `href=\"#\"` goes to the top." },
            { vi: "`mailto:` mở chương trình thư; `download` gợi ý tải tệp; hình ảnh cũng làm liên kết được.", en: "`mailto:` opens the email program; `download` suggests saving the file; images can be links too." }
          ] },
          { hinh: "tin12-bai10/tin12-h10-3.svg", alt: "Liên kết tới vị trí trong trang bằng id", chu: { vi: "Hình 10.3. href=\"#id\" trỏ tới phần tử có id tương ứng", en: "Figure 10.3. href=\"#id\" points to the element with that id" } }]
        ] }
      ],
      giang: [["With target=\"_blank\" to a strange site, add rel=\"noopener\".", "Khi dùng target=\"_blank\" tới trang lạ, thêm rel=\"noopener\"."]],
      hoiGV: [["Activity 2: which kinds of links have you met on the web?", "Hoạt động 2: em đã gặp những loại liên kết nào khi duyệt web?", "Chữ xanh gạch chân, hình, nút, menu, tải tệp, gửi thư, mục lục, Lên đầu trang, chia sẻ mạng xã hội."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Kiểm tra từng liên kết (Python)", en: "Checking each link (Python)" },
      khoi: [
        { p: { vi: "Gõ các giá trị href cách nhau dấu ;. Chương trình cho biết mỗi href là liên kết loại gì và báo lỗi thường gặp (thiếu https://, đường dẫn trên máy, dấu cách trong tên tệp).", en: "Type href values separated by ;. The program tells you what kind of link each one is and reports common mistakes (missing https://, a path on your own computer, spaces in file names)." } },
        { py: "# Link checker: what kind of link is each href?\nimport re\n\nline = input(\"hrefs (separate with ;): \")\nfor href in line.split(\";\"):\n    h = href.strip()\n    if h == \"\":\n        continue\n    print(\"href =\", h)\n    if h == \"#\":\n        print(\"   in-page link: back to the top of the page\")\n    elif h.startswith(\"#\"):\n        print(\"   in-page link: jumps to the element with id =\", h[1:])\n    elif h.startswith(\"mailto:\"):\n        print(\"   email link: opens a new email to\", h[7:])\n    elif re.match(r\"^[a-z]+://\", h):\n        proto, rest = h.split(\"://\", 1)\n        domain = rest.split(\"/\", 1)[0]\n        path = rest[len(domain):] or \"/\"\n        print(\"   absolute path | protocol:\", proto, \"| domain:\", domain, \"| path:\", path)\n    elif re.match(r\"^[A-Za-z]:\\\\\", h) or \"\\\\\" in h:\n        print(\"   ERROR: a path on your own computer. It breaks on other computers.\")\n    elif h.startswith(\"www.\") or re.match(r\"^[a-z0-9-]+\\.(com|vn|org|net)(/|$)\", h):\n        print(\"   ERROR: missing https:// so the browser treats it as a relative path.\")\n        print(\"   Fix: https://\" + h)\n    else:\n        page, _, part = h.partition(\"#\")\n        kind = \"relative path to \" + page\n        if part:\n            kind += \", then jumps to id = \" + part\n        print(\"   \" + kind)\n        if \" \" in page:\n            print(\"   WARNING: spaces in a file name cause errors. Use _ instead.\")\n        ups = page.count(\"../\")\n        if ups:\n            print(\"   goes up\", ups, \"folder level(s) first\")", vao: "thong_tin.html#lien_he; www.google.com; #lich; https://vi.wikipedia.org/wiki/HTML; ../index.html; mailto:clb@example.com" },
        { p: { vi: "Thử thêm `thong tin.html` và `#`.", en: "Also try `thong tin.html` and `#`." } }
      ],
      giang: [["Read each line: is the link correct?", "Đọc từng dòng: liên kết có đúng không?"]],
      lenh: [["Check all the links of your CLB.html page.", "Kiểm tra mọi liên kết của trang CLB.html."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Thực hành · Nhiệm vụ 1", en: "Period 2 · 3. Practice · Task 1" },
      tieu: { vi: "Trang chủ CLB.html có ba liên kết", en: "The home page CLB.html with three links" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Tạo thư mục website_clb; mở trình soạn thảo, gõ khung trang.", en: "Make the folder website_clb; open the editor and type the page frame." },
            { vi: "Liên kết tới thong_tin.html bằng đường dẫn tương đối.", en: "Link to thong_tin.html with a relative path." },
            { vi: "Liên kết tới bài Vovinam trên Wikipedia, thêm target=\"_blank\".", en: "Link to the Vovinam article on Wikipedia with target=\"_blank\"." },
            { vi: "Liên kết mailto: tới ban chủ nhiệm; lưu CLB.html, nháy thử.", en: "A mailto: link to the club leaders; save CLB.html and test it." }
          ] }],
          [{ ma: "<p>Xem <a href=\"thong_tin.html\">thông tin chi tiết</a>.</p>\n<p>Tìm hiểu về\n  <a href=\"https://vi.wikipedia.org/wiki/Vovinam\" target=\"_blank\">môn võ Vovinam</a>.</p>\n<p><a href=\"mailto:clb@example.com\">Gửi thư cho ban chủ nhiệm</a></p>" },
          { p: { vi: "example.com là tên miền dành cho ví dụ; khi làm bài em thay bằng địa chỉ thật.", en: "example.com is a domain for examples; use a real address in your work." } }]
        ] }
      ],
      giang: [["Vovinam is a Vietnamese martial art. The article opens in a new tab.", "Vovinam là môn võ Việt Nam. Bài viết mở ở thẻ mới."]],
      lenh: [["Build CLB.html now.", "Tạo trang CLB.html ngay."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 3. Thực hành · Nhiệm vụ 2", en: "Period 2 · 3. Practice · Task 2" },
      tieu: { vi: "Trang thong_tin.html có mục lục", en: "thong_tin.html with a table of contents" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Đặt id cho các đích: h1 (dau_trang), hai h2 (the_thao, nghe_thuat).", en: "Give the targets ids: h1 (dau_trang), two h2 (the_thao, nghe_thuat)." },
            { vi: "Mục lục là danh sách ul, mỗi mục là liên kết href=\"#id\".", en: "The table of contents is a ul; each item is a link href=\"#id\"." },
            { vi: "Cuối trang thêm liên kết href=\"#dau_trang\" (Lên đầu trang).", en: "At the bottom add href=\"#dau_trang\" (Back to top)." },
            { vi: "Mở CLB.html, nháy sang thong_tin.html, thử mục lục.", en: "Open CLB.html, click through to thong_tin.html and test the contents." }
          ] }],
          [{ ma: "<h1 id=\"dau_trang\">Thông tin các câu lạc bộ</h1>\n<ul>\n  <li><a href=\"#the_thao\">Câu lạc bộ thể thao</a></li>\n  <li><a href=\"#nghe_thuat\">Câu lạc bộ nghệ thuật</a></li>\n</ul>\n<h2 id=\"the_thao\">Câu lạc bộ thể thao</h2>\n...\n<p><a href=\"#dau_trang\">Lên đầu trang</a></p>" },
          { p: { vi: "Trang ngắn thì nháy có vẻ “không có tác dụng”: thu nhỏ cửa sổ hoặc thêm đoạn văn để thấy trang cuộn.", en: "On a short page the link seems to do nothing: make the window smaller or add paragraphs to see it scroll." } }]
        ] }
      ],
      giang: [["The id in href must match the id of the target exactly.", "id trong href phải trùng khớp với id của đích."]],
      lenh: [["Build thong_tin.html and test every link.", "Tạo thong_tin.html và thử mọi liên kết."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Lỗi thường gặp – Luyện tập", en: "Period 2 · Common mistakes and practice" },
      tieu: { vi: "Lỗi thường gặp và luyện tập", en: "Common mistakes and practice" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Thiếu https:// (href=\"www.google.com\"): bị hiểu là đường dẫn tương đối.", en: "Missing https:// (href=\"www.google.com\"): treated as a relative path." },
            { vi: "Quên dấu # hoặc id ở đích viết khác (hoa/thường, gạch).", en: "A missing # or a different id at the target (case, underscores)." },
            { vi: "Dùng đường dẫn C:\\Users\\… cho trang trong website: sang máy khác là hỏng.", en: "Using C:\\Users\\… for site pages: it breaks on other computers." },
            { vi: "Tên tệp có dấu cách, chữ có dấu: dễ lỗi; dùng tên không dấu, nối bằng _.", en: "Spaces or accents in file names cause errors; use plain names joined by _." },
            { vi: "Quên thẻ đóng </a>: cả phần sau thành liên kết.", en: "A missing </a>: everything after it becomes a link." }
          ] }],
          [{ p: { vi: "**Luyện tập:**", en: "**Practice:**" } },
          { so: [
            { vi: "Trong thong_tin.html, viết liên kết quay về trang chủ CLB.html.", en: "In thong_tin.html, write a link back to the home page CLB.html." },
            { vi: "Viết trang giới thiệu bản thân có ít nhất ba liên kết tới trang web của ba bạn cùng lớp.", en: "Write an about-me page with at least three links to the web pages of three classmates." }
          ] },
          { ma: "<a href=\"CLB.html\">Về trang chủ</a>" }]
        ] }
      ],
      giang: [["Most broken links come from a missing hash sign or a wrong id.", "Phần lớn liên kết hỏng do thiếu dấu # hoặc sai id."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Một URL đầy đủ gồm những phần nào?", en: "What are the parts of a full URL?" }, dap: { vi: "Giao thức, tên miền, đường dẫn tới tệp.", en: "Protocol, domain and path to the file." } },
          { cau: { vi: "Mở liên kết ở thẻ mới dùng giá trị target nào?", en: "Which target value opens a new tab?" }, chon: [{ vi: "_self", en: "_self" }, { vi: "_blank", en: "_blank" }, { vi: "_top", en: "_top" }], dung: 1, dap: { vi: "_blank.", en: "_blank." } },
          { cau: { vi: "Từ bai_tap/bai1.html về index.html ở thư mục website viết href thế nào?", en: "From bai_tap/bai1.html to index.html in the site folder, what is the href?" }, dap: { vi: "../index.html.", en: "../index.html." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Liên kết tới phần có id=\"lien_he\" trong trang thong_tin.html?", en: "A link to id=\"lien_he\" in thong_tin.html?" }, dap: { vi: "href=\"thong_tin.html#lien_he\".", en: "href=\"thong_tin.html#lien_he\"." } },
          { cau: { vi: "Liên kết mở chương trình thư điện tử bắt đầu bằng gì?", en: "How does an email link start?" }, dap: { vi: "mailto:", en: "mailto:" } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "ANCHOR", hang: [
          { dap: "TARGET", vt: 1, goiY: { vi: "Thuộc tính chọn nơi mở trang đích.", en: "The attribute that sets where the page opens." } },
          { dap: "DOWNLOAD", vt: 3, goiY: { vi: "Thuộc tính gợi ý tải tệp về máy.", en: "The attribute that suggests saving a file." } },
          { dap: "PROTOCOL", vt: 5, goiY: { vi: "Phần https trong URL.", en: "The https part of a URL." } },
          { dap: "HREF", vt: 0, goiY: { vi: "Thuộc tính ghi đường dẫn tới đích.", en: "The attribute that holds the target path." } },
          { dap: "DOMAIN", vt: 1, goiY: { vi: "Tên miền, ví dụ vi.wikipedia.org.", en: "For example vi.wikipedia.org." } },
          { dap: "HYPERTEXT", vt: 4, goiY: { vi: "Siêu văn bản.", en: "Text with links to other texts." } }
        ], loiKet: { vi: "ANCHOR – mỏ neo, tên đầy đủ của thẻ a.", en: "ANCHOR – the full name of the a tag." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Siêu văn bản chứa nhiều dạng dữ liệu và liên kết; URL = giao thức + tên miền + đường dẫn.", en: "Hypertext holds many kinds of data and links; URL = protocol + domain + path." },
          { vi: "Tuyệt đối: ghi đầy đủ; tương đối: tính từ trang hiện tại (tên tệp, thu_muc/tệp, ../tệp).", en: "Absolute: complete; relative: from the current page (file, folder/file, ../file)." },
          { vi: "<a href=\"…\" target=\"…\">; _blank mở thẻ mới; href=\"#id\" tới vị trí trong trang; mailto: gửi thư.", en: "<a href=\"…\" target=\"…\">; _blank opens a new tab; href=\"#id\" jumps in the page; mailto: sends email." }
        ] },
        { so: [
          { vi: "Hoàn thành trang giới thiệu bản thân có ba liên kết (mục Luyện tập).", en: "Finish the about-me page with three links (Practice)." },
          { vi: "Làm đề luyện tập Bài 10 trên Góc Lý Tin.", en: "Do the Lesson 10 practice test on Goc Ly Tin." },
          { vi: "Chuẩn bị Bài 11. Chèn tệp đa phương tiện và khung nội tuyến.", en: "Prepare for Lesson 11. Adding media files and inline frames." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 11. Chèn tệp đa phương tiện và khung nội tuyến.", en: "See you in Lesson 11. Adding media files and inline frames." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What can you do on a web page that you cannot do in a book?", "Trên trang web em làm được gì mà sách không làm được?", "Click links to jump to other pages, watch videos (bấm liên kết, xem video)."]]}, "7": {"g": [["Hypertext contains links to other pages, pictures and videos.", "Siêu văn bản chứa liên kết đến trang khác, hình ảnh, video."]], "t": [["hypertext", "/ˈhaɪpətekst/", "siêu văn bản"], ["URL", "/ˌjuː ɑːr ˈel/", "địa chỉ URL"]]}, "8": {"g": [["An absolute path is the full address; a relative path starts from the current page.", "Đường dẫn tuyệt đối là địa chỉ đầy đủ; tương đối tính từ trang hiện tại."]], "t": [["absolute path", "/ˈæbsəluːt pɑːθ/", "đường dẫn tuyệt đối"], ["relative path", "/ˈrelətɪv pɑːθ/", "đường dẫn tương đối"]], "q": [["What does ../ mean in a path?", "../ trong đường dẫn nghĩa là gì?", "Go up one folder (lên thư mục cha)."]], "m": "Vẽ cây thư mục website lên bảng để HS lần đường dẫn bằng tay."}, "9": {"m": "Cho HS dự đoán đường dẫn trước rồi chạy chương trình kiểm tra."}, "10": {"g": [["The a tag makes a link; href tells where to go.", "Thẻ a tạo liên kết; href cho biết đi đến đâu."], ["target equals _blank opens the link in a new tab.", "target=\"_blank\" mở liên kết ở thẻ mới."]], "t": [["hyperlink", "/ˈhaɪpəlɪŋk/", "siêu liên kết"], ["anchor", "/ˈæŋkə/", "neo (thẻ a)"]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"q": [["How do you link to a part of the same page?", "Làm sao liên kết đến một phần trong cùng trang?", "Give the target an id and use href=\"#id\"."]], "t": [["id", "/ˌaɪ ˈdiː/", "định danh"]]}, "13": {"m": "Cho HS gõ cả đường dẫn sai (thiếu https://) để thấy chương trình nhận ra lỗi."}, "14": {"l": [["Make the folder website_clb and save all files inside it.", "Tạo thư mục website_clb và lưu mọi tệp trong đó."]], "m": "Nhắc HS đặt tên tệp không dấu, không khoảng trắng để liên kết không lỗi."}, "15": {"l": [["Click each link in the table of contents to test it.", "Bấm từng liên kết trong mục lục để kiểm tra."]]}, "16": {"q": [["Why does href=\"www.google.com\" not open Google?", "Vì sao href=\"www.google.com\" không mở Google?", "Without https:// it is treated as a relative path (bị hiểu là đường dẫn tương đối)."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What is the difference between absolute and relative paths?", "Đường dẫn tuyệt đối và tương đối khác nhau thế nào?", "Absolute is the full address; relative starts from the current page."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
