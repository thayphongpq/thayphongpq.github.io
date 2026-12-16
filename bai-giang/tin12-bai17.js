/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 17. Các mức ưu tiên của bộ chọn · Chủ đề 4 · 2 tiết (tiết 2 có thực hành trang Giới thiệu HTML và CSS)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai17.html (theo SGK Tin học 12 KNTT trang 96–101 và bài giảng của thầy).
   Chưa đối chiếu với tệp PowerPoint Bài 17 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) và mã AI 12.C2.1 là tôi lấy theo các bài HTML trước;
   slide AI, :not(), ::selection là phần mở rộng; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải; ghi chú về @media là của trang tóm tắt.
   Hai chương trình Python tự viết, chỉ để minh hoạ: tính trọng số bộ chọn (id 100, lớp/lớp giả/thuộc tính 10, phần tử/phần tử giả 1;
   cách cộng thành một số đúng khi mỗi loại dưới 10 thành phần); tìm mẫu thắng giữa nhiều mẫu (!important, style nội tuyến, trọng số, thứ tự).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai17/. */
window.BAI_GIANG = {
  ma: "tin12-bai17",
  tieuDe: { vi: "Bài 17. Các mức ưu tiên của bộ chọn", en: "Lesson 17. Selector priorities" },
  tomTat: "../tin-hoc/tin12-bai17.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 lí thuyết, tiết 2 thực hành (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Notepad++ (hoặc Visual Studio Code) và trình duyệt; hai ảnh logo html.png, css.png; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A lab with Notepad++ (or Visual Studio Code) and a browser; two logos html.png and css.png; TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 17 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 17 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi.", en: "Informatics 12 textbook (Applied Informatics), notebook." },
        { vi: "Ôn bộ chọn quan hệ (Bài 15), class và id (Bài 16).", en: "Revise relationship selectors (Lesson 15) and class and id (Lesson 16)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: hover, visited, active, focus, first-line, specificity, cascade là tiếng Anh; quy tắc ưu tiên nói được bằng câu ngắn; bảng từ (slide 4), Worksheet 17. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên lớp giả bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 3: hover, visited, active, focus, first-line, specificity and cascade are English; priority rules fit in short sentences; word list (slide 4), Worksheet 17. New classes: Level 2 – teach in Vietnamese and read pseudo-class names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 17; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "pseudo-class", am: "/ˈsjuːdəʊ klɑːs/", nghia: "lớp giả", cau: ":hover is a pseudo-class." },
        { tu: "pseudo-element", am: "/ˈsjuːdəʊ ˈelɪmənt/", nghia: "phần tử giả", cau: "::first-line is a pseudo-element." },
        { tu: "state", am: "/steɪt/", nghia: "trạng thái", cau: "A link has a visited state." },
        { tu: "hover", am: "/ˈhɒvə/", nghia: "di chuột lên", cau: "The link turns pink when you hover over it." },
        { tu: "specificity", am: "/ˌspesɪˈfɪsəti/", nghia: "trọng số (độ cụ thể)", cau: "An id has a high specificity." },
        { tu: "cascade", am: "/kæˈskeɪd/", nghia: "xếp tầng (thứ tự cuối cùng)", cau: "By the cascade, the last rule wins." },
        { tu: "override", am: "/ˌəʊvəˈraɪd/", nghia: "ghi đè, thắng", cau: "A class rule overrides a tag rule." },
        { tu: "media", am: "/ˈmiːdiə/", nghia: "thiết bị hiển thị", cau: "@media rules depend on the screen size." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả trạng thái", en: "Describing a state" }, mau: ["When you hover over the link, it turns pink.", "A visited link is green."] },
          { chucNang: { vi: "Tính trọng số", en: "Working out specificity" }, mau: ["#menu li a:hover has one id, one pseudo-class and two elements, so its weight is 112.", "A class is worth ten."] },
          { chucNang: { vi: "Nói mẫu thắng", en: "Saying which rule wins" }, mau: [".test overrides p because 10 is greater than 1.", "The two rules have the same weight, so the last one wins."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên lớp giả, tính trọng số và khi giải thích mẫu thắng.", en: "Ss use English when they read pseudo-class names, work out weights and explain the winning rule." }
      },
      c4: {
        content: { vi: "Pseudo-class, pseudo-element; thứ tự ưu tiên (!important, nội tuyến, media, trọng số, thứ tự cuối cùng, kế thừa, mặc định); cách tính trọng số.", en: "Pseudo-classes and pseudo-elements; the priority order (!important, inline, media, specificity, cascade, inheritance, default); how to work out specificity." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả trạng thái, tính trọng số và nói mẫu thắng.", en: "Use the frames in b) to describe states, work out weights and say which rule wins." },
        cognition: { vi: "Tách bộ chọn thành thành phần; suy luận theo bảng ưu tiên.", en: "Split selectors into parts; reason with the priority table." },
        culture: { vi: "Thanh điều hướng của các website quen thuộc; thiết kế web cho điện thoại (@media).", en: "Navigation bars on familiar websites; designing for phones (@media)." }
      },
      phieu: {
        tomTat: [
          "A pseudo-class (:) is a state: :link, :visited, :hover, :active, :focus, :first-child, :nth-child(n).",
          "A pseudo-element (::) is a part: ::first-line, ::first-letter, ::before, ::after.",
          "Priority: !important, inline style, media, specificity, cascade (last rule), inheritance, browser default.",
          "Specificity: id 100; class, pseudo-class, attribute 10; element, pseudo-element 1; *, combinators 0."
        ],
        viDu: {
          de: "Work out the weight of #menu li a:hover.",
          buoc: [
            "Step 1 – Split it: #menu, li, a, :hover.",
            "Step 2 – One id = 100; two elements = 2; one pseudo-class = 10.",
            "Step 3 – Add them: 100 + 2 + 10 = 112."
          ]
        },
        cau: [
          { loai: "chon", de: "Which pseudo-class styles a link while the mouse is over it?", chon: [":link", ":visited", ":hover", ":first-child"], dung: 2, dap: "C. :hover." },
          { loai: "ghep", de: "Match each selector with its weight.", cap: [["p > em", "2"], ["a:hover", "11"], [".test #p11", "110"], ["p > em#p123", "102"]], dap: "1 – 2; 2 – 11; 3 – 110; 4 – 102." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "With <p class=\"test\">, .test {color: green} beats p {color: red} wherever it is written.", dung: true }, { en: "class=\"xanh do\" and class=\"do xanh\" can give different colours.", dung: false }, { en: "::before needs the content property.", dung: true }, { en: "An inherited value beats a rule written for the child.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "Work out the weights of #n12 > .test and p + em.test.", dap: "110 and 12." },
          { loai: "giaiThich", de: "Explain in English why the order :link, :visited, :hover, :active matters.", dap: "All four have the same weight, so the last rule wins; if :hover comes before :visited, visited links do not change colour on hover." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 17; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Dùng được pseudo-class và pseudo-element.", en: "Uses pseudo-classes and pseudo-elements." },
          { vi: "Nêu được thứ tự ưu tiên khi áp dụng CSS.", en: "States the priority order of CSS." },
          { vi: "Tính đúng trọng số, giải thích được mẫu thắng.", en: "Works out weights and explains the winning rule." }
        ],
        ngonNgu: [
          { vi: "Đọc đúng hover, visited, active, focus, specificity.", en: "Reads hover, visited, active, focus and specificity correctly." },
          { vi: "Giải thích bằng because, so.", en: "Explains with because and so." }
        ],
        exit: [
          { vi: "Viết mẫu: đoạn văn to lên 120% khi di chuột qua.", en: "Write a rule: a paragraph grows to 120% on hover." },
          { vi: "Tính trọng số của p.test em.more.", en: "Work out the weight of p.test em.more." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: hai mẫu mâu thuẫn, mẫu nào thắng?", en: "Warm-up: two clashing rules, which wins?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy cần quy tắc ưu tiên.", en: "Know the objectives; meet the key words; see the need for priority rules." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["One rule says red, another says blue. Which wins?", "Một mẫu tô đỏ, một mẫu tô xanh. Mẫu nào thắng?"]] },
          thucHien: { vi: "Cặp đôi dự đoán; chơi ghép thẻ.", en: "Pairs predict; they play the matching game.", noi: [["Maybe the last rule wins.", "Có lẽ mẫu viết sau thắng."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["The browser does not choose at random.", "Trình duyệt không chọn ngẫu nhiên."]] },
          ketLuan: { vi: "GV dẫn vào bộ quy tắc ưu tiên.", en: "T leads in to the priority rules.", noi: [["CSS has clear priority rules.", "CSS có quy tắc ưu tiên rõ ràng."]] }
        } },
      { ten: { vi: "Pseudo-class, pseudo-element; thứ tự ưu tiên", en: "Pseudo-classes, pseudo-elements; the priority order" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Dùng được lớp giả, phần tử giả; nêu thứ tự ưu tiên; tính trọng số.", en: "Use pseudo-classes and pseudo-elements; state the priority order; work out weights." },
        noiDung: { vi: "Hoạt động 1; Bảng 17.1, 17.2; Hoạt động 2; Bảng 17.3; chương trình tính trọng số.", en: "Activity 1; Tables 17.1 and 17.2; Activity 2; Table 17.3; the specificity program." },
        sanPham: { vi: "Nhận xét Hoạt động 1, 2; bảng trọng số tự tính.", en: "Activity 1 and 2 comments; self-made weight tables." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu Hoạt động 1 (slide 7), giảng phần tử giả (slide 8), Hoạt động 2 và thứ tự ưu tiên (slide 9), chạy chương trình (slide 10).", en: "T sets Activity 1 (slide 7), explains pseudo-elements (slide 8), Activity 2 and the priority order (slide 9) and runs the program (slide 10).", noi: [["One colon for a state, two colons for a part.", "Một dấu hai chấm cho trạng thái, hai dấu cho một phần."]] },
          thucHien: { vi: "HS thử lớp giả, tính trọng số.", en: "Ss try pseudo-classes and work out weights.", noi: [["a:hover is eleven.", "a:hover bằng mười một."]] },
          baoCao: { vi: "HS trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Ss present; the class plays true/false (slide 11).", noi: [["!important comes first.", "!important đứng đầu."]] },
          ketLuan: { vi: "GV chốt bảy mức ưu tiên.", en: "T sums up the seven levels.", noi: [["Remember the order from top to bottom.", "Nhớ thứ tự từ trên xuống."]] }
        } },
      { ten: { vi: "Trọng số, cascading, kế thừa; thực hành", en: "Specificity, cascade, inheritance; practice" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Tính trọng số; giải thích mẫu thắng; làm trang có thanh điều hướng và ảnh hiện khi nhấn giữ.", en: "Work out weights; explain the winner; build a page with a nav bar and images shown on press." },
        noiDung: { vi: "Bảng 17.4, 17.5; chương trình tìm mẫu thắng; cascading, kế thừa, !important; thực hành; lỗi thường gặp, luyện tập.", en: "Tables 17.4 and 17.5; the winner program; cascade, inheritance, !important; practice; common mistakes and exercises." },
        sanPham: { vi: "Thư mục bai17 với bai17.html, bai17.css.", en: "The bai17 folder with bai17.html and bai17.css." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng trọng số (slide 12), chạy chương trình (slide 13), giảng cascading và kế thừa (slide 14), giao thực hành (slide 15), luyện tập (slide 16).", en: "T explains specificity (slide 12), runs the program (slide 13), explains cascade and inheritance (slide 14) and sets the practice (slide 15) and exercises (slide 16).", noi: [["Inherited values lose to any direct rule.", "Giá trị kế thừa thua mọi mẫu áp dụng trực tiếp."]] },
          thucHien: { vi: "HS làm trang, phân tích trọng số các bộ chọn.", en: "Ss build the page and analyse the weights.", noi: [["nav a:hover is 12, so it beats nav a.", "nav a:hover bằng 12 nên thắng nav a."]] },
          baoCao: { vi: "Vài HS chiếu trang, giải thích.", en: "Some Ss show their pages and explain.", noi: [["The logo appears while I hold the mouse.", "Logo hiện ra khi em giữ chuột."]] },
          ketLuan: { vi: "GV chốt cách đọc một bảng CSS.", en: "T sums up how to read a style sheet.", noi: [["Compare weights before order.", "So trọng số trước, thứ tự sau."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ HOVER.", en: "A 6-box game; the HOVER crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá HOVER.", en: "Mystery box answers; the keyword HOVER." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; Vận dụng: :focus, :nth-child(), ::before, ::after; chuẩn bị Bài 18.", en: "Key points; Application: :focus, :nth-child(), ::before, ::after; preparing for Lesson 18." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 18 (slide 20).", en: "T comments and asks Ss to prepare Lesson 18 (slide 20).", noi: [["Next lesson we build a whole website.", "Bài sau ta làm cả một website."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính", en: "Topic 4. Solving problems with the help of computers" },
      tieu: { vi: "Bài 17. Các mức ưu tiên của bộ chọn", en: "Lesson 17. Selector priorities" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Sometimes two rules disagree.", "Chào cả lớp. Đôi khi hai mẫu định dạng mâu thuẫn nhau."],
        ["Today we learn how the browser decides.", "Hôm nay ta học cách trình duyệt quyết định."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Dùng được pseudo-class (lớp giả) và pseudo-element (phần tử giả).", en: "Use pseudo-classes and pseudo-elements." },
          { vi: "Hiểu thứ tự ưu tiên khi nhiều mẫu cùng áp dụng cho một phần tử.", en: "Understand the priority order when several rules apply to one element." },
          { vi: "Tính được trọng số bộ chọn; giải thích vì sao một mẫu được áp dụng.", en: "Work out selector weights; explain why a rule applies." }
        ] }
      ],
      giang: [["By the end, no colour on your page will surprise you.", "Cuối bài, không màu nào trên trang làm em bất ngờ nữa."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Dùng Inspect (F12) xem mẫu nào đang được áp dụng, mẫu nào bị gạch.", en: "Use Inspect (F12) to see which rule applies and which is crossed out." }],
            [{ vi: "AI", en: "AI" }, "12.C2.1", { vi: "Nhờ AI tính trọng số một bộ chọn, rồi tự kiểm tra bằng bảng và chương trình.", en: "Ask AI for a selector's weight, then check it with the table and the program." }]
          ] } }
      ],
      giang: [["In Inspect, a crossed-out rule is one that lost.", "Trong Inspect, mẫu bị gạch ngang là mẫu đã thua."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["pseudo-class", "/ˈsjuːdəʊ klɑːs/", "lớp giả"],
            ["pseudo-element", "/ˈsjuːdəʊ ˈelɪmənt/", "phần tử giả"],
            ["state", "/steɪt/", "trạng thái"],
            ["hover", "/ˈhɒvə/", "di chuột lên"],
            ["specificity", "/ˌspesɪˈfɪsəti/", "trọng số (độ cụ thể)"],
            ["cascade", "/kæˈskeɪd/", "xếp tầng (thứ tự cuối cùng)"],
            ["override", "/ˌəʊvəˈraɪd/", "ghi đè, thắng"],
            ["media", "/ˈmiːdiə/", "thiết bị hiển thị"]
          ] } }
      ],
      tu: [["specificity", "/ˌspesɪˈfɪsəti/", "trọng số"], ["hover", "/ˈhɒvə/", "di chuột lên"]],
      giang: [["Pseudo means not real: a pseudo-class needs no class attribute.", "Pseudo nghĩa là giả: lớp giả không cần thuộc tính class."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Hai mẫu mâu thuẫn: trình duyệt chọn mẫu nào?", en: "Two clashing rules: which does the browser choose?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Em đã biết gán mẫu theo thẻ (p), lớp (.test), mã định danh (#p11), quan hệ (h2 + p), CSS nội tuyến… Nếu một đoạn văn chịu hai mẫu, một tô đỏ, một tô xanh, trình duyệt chọn mẫu nào?", en: "You can style by tag (p), class (.test), id (#p11), relation (h2 + p), inline CSS… If one paragraph gets two rules, red and blue, which does the browser choose?" } }],
          [{ hoi: { cau: { vi: "Trình duyệt chọn thế nào?", en: "How does the browser choose?" }, chon: [{ vi: "Ngẫu nhiên", en: "At random" }, { vi: "Theo bộ quy tắc ưu tiên", en: "By a set of priority rules" }, { vi: "Luôn chọn mẫu viết trước", en: "Always the first rule" }], dung: 1, giai: { vi: "Xét !important, nội tuyến, rồi trọng số, rồi thứ tự viết; không có mẫu trực tiếp thì kế thừa hoặc mặc định.", en: "It checks !important, inline style, then weight, then order; with no direct rule, inheritance or the default." } } }]
        ] }
      ],
      giang: [["The more specific the selector, the stronger it is.", "Bộ chọn càng cụ thể thì càng mạnh."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          [":hover", "di chuột lên"],
          [":visited", "liên kết đã mở"],
          [":active", "đang nhấn giữ chuột"],
          [":focus", "đang nhận tiêu điểm"],
          ["::first-line", "dòng đầu tiên"],
          ["::first-letter", "chữ cái đầu tiên"]
        ] } }
      ],
      giang: [["Match each selector with its meaning.", "Ghép mỗi bộ chọn với ý nghĩa của nó."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1a. Pseudo-class", en: "Period 1 · 1a. Pseudo-classes" },
      tieu: { vi: "Lớp giả: trạng thái của phần tử", en: "Pseudo-classes: an element's state" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Hoạt động 1.** Liên kết có màu gì khi chưa mở, đã mở, khi trỏ chuột? Phần nào của đoạn văn chữ đỏ?", en: "**Activity 1.** What colour is a link before and after it is opened, and on hover? Which part of the paragraph is red?" } },
          { ma: "a:link    { color: red; }\na:visited { color: green; }\na:hover   { color: hotpink; }\np::first-line { color: red; font-size: 1.2em; }" },
          { p: { vi: "Lớp giả viết sau bộ chọn với **một** dấu hai chấm; trạng thái có sẵn, không cần thêm class.", en: "A pseudo-class follows the selector with **one** colon; the states are built in, so no class is needed." } }],
          [{ bang: {
            dau: [{ vi: "Lớp giả", en: "Pseudo-class" }, { vi: "Ý nghĩa", en: "Meaning" }],
            hang: [
              [":link / :visited", { vi: "Liên kết chưa mở / đã mở", en: "Link not yet / already opened" }],
              [":hover", { vi: "Đang trỏ chuột lên", en: "Mouse over it" }],
              [":active", { vi: "Đang nhấn giữ chuột", en: "Being pressed" }],
              [":focus", { vi: "Đang nhận tiêu điểm (ô đang gõ)", en: "Has focus (box being typed in)" }],
              [":first-child / :last-child", { vi: "Con đầu / con cuối", en: "First / last child" }],
              [":nth-child(n)", { vi: "Con thứ n (số, odd, even)", en: "The nth child (number, odd, even)" }]
            ] } },
          { p: { vi: "Viết theo thứ tự :link → :visited → :hover → :active.", en: "Write them in the order :link → :visited → :hover → :active." } }]
        ] }
      ],
      giang: [["You don't add anything to the HTML; the browser knows the state.", "Không cần thêm gì vào HTML; trình duyệt tự biết trạng thái."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1b. Pseudo-element", en: "Period 1 · 1b. Pseudo-elements" },
      tieu: { vi: "Phần tử giả: một phần của phần tử", en: "Pseudo-elements: part of an element" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Phần tử giả", en: "Pseudo-element" }, { vi: "Ý nghĩa", en: "Meaning" }, { vi: "Ví dụ", en: "Example" }],
            hang: [
              ["::first-line", { vi: "Dòng đầu tiên", en: "First line" }, "p::first-line {color: red;}"],
              ["::first-letter", { vi: "Chữ cái đầu tiên", en: "First letter" }, "p::first-letter {font-size: 200%;}"],
              ["::before", { vi: "Chèn trước nội dung (cần content)", en: "Inserted before (needs content)" }, "h2::before {content: \"» \";}"],
              ["::after", { vi: "Chèn sau nội dung", en: "Inserted after" }, "a::after {content: \" >\";}"],
              ["::selection", { vi: "Phần đang bôi đen", en: "Selected text" }, "::selection {background-color: yellow;}"]
            ] } },
          { p: { vi: "Phần tử giả viết với **hai** dấu hai chấm. Dòng đầu phụ thuộc độ rộng cửa sổ: thu hẹp cửa sổ thì dòng đỏ ngắn lại.", en: "A pseudo-element uses **two** colons. The first line depends on the window width: narrow the window and the red line gets shorter." } }],
          [{ hoi: { cau: { vi: "Đổi màu chữ khi đang nhấn giữ chuột vào một vùng: dùng gì?", en: "Change the text colour while a box is being pressed: which one?" }, chon: [{ vi: ":hover", en: ":hover" }, { vi: ":active", en: ":active" }, { vi: "::first-line", en: "::first-line" }], dung: 1, giai: { vi: ".vung:active { color: red; } – chỉ trỏ chuột (chưa nhấn) thì dùng :hover.", en: ".vung:active { color: red; } – for just hovering, use :hover." } } },
          { ma: "p:hover { font-size: 120%; }  /* chữ to lên khi rê chuột */" }]
        ] }
      ],
      giang: [["One colon: a state. Two colons: a part.", "Một dấu hai chấm: trạng thái. Hai dấu: một phần."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2a. Thứ tự ưu tiên", en: "Period 1 · 2a. The priority order" },
      tieu: { vi: "Hoạt động 2 và bảy mức ưu tiên", en: "Activity 2 and the seven priority levels" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Hoạt động 2.** “Tin học 12” màu gì? Đổi chỗ hai mẫu thì sao?", en: "**Activity 2.** What colour is the paragraph text? What if we swap the rules?" } },
          { ma: "<p class=\"test\">Tin học 12</p>\n.test { color: green; }\np     { color: red; }" },
          { p: { vi: "Xanh lá: .test trọng số 10 thắng p trọng số 1, dù p viết sau; đổi chỗ vẫn xanh lá.", en: "Green: .test (10) beats p (1) even though p comes later; swapping changes nothing." } },
          { hinh: "tin12-bai17/tin12-h17-1.svg", alt: "Thứ tự ưu tiên khi áp dụng CSS", chu: { vi: "Hình 17.1. Thứ tự ưu tiên khi áp dụng CSS", en: "Figure 17.1. The CSS priority order" } }],
          [{ so: [
            { vi: "**!important** – cao nhất.", en: "**!important** – highest." },
            { vi: "**CSS nội tuyến** (thuộc tính style).", en: "**Inline CSS** (the style attribute)." },
            { vi: "**Theo thiết bị** (@media … khi thoả điều kiện).", en: "**Media** (@media … when the condition holds)." },
            { vi: "**Trọng số** lớn nhất.", en: "**The biggest specificity.**" },
            { vi: "**Thứ tự cuối cùng**: cùng trọng số, mẫu viết sau thắng.", en: "**Cascade**: equal weights, the last rule wins." },
            { vi: "**Kế thừa** từ phần tử cha.", en: "**Inheritance** from the parent." },
            { vi: "**Mặc định** của trình duyệt.", en: "**The browser default.**" }
          ] }]
        ] }
      ],
      giang: [["Order only matters when the weights are equal.", "Thứ tự viết chỉ có tác dụng khi trọng số bằng nhau."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Tính trọng số bộ chọn (Python)", en: "Working out specificity (Python)" },
      khoi: [
        { p: { vi: "Gõ một hoặc nhiều bộ chọn cách nhau dấu phẩy. Chương trình đếm id, lớp (lớp giả, thuộc tính), phần tử (phần tử giả) và tính trọng số từng bộ chọn.", en: "Type one or more selectors separated by commas. The program counts ids, classes (pseudo-classes, attributes) and elements (pseudo-elements) and works out each weight." } },
        { py: "# Specificity of CSS selectors: id = 100, class = 10, element = 1\nimport re\nTOKEN = r\"#[\\w-]+|\\.[\\w-]+|\\[[^\\]]*\\]|::[\\w-]+|:[\\w-]+(?:\\([^)]*\\))?|[a-zA-Z][\\w-]*|\\*\"\n\n\ndef weight(sel):\n    ids = classes = elems = 0\n    for t in re.findall(TOKEN, sel):\n        if t.startswith(\"#\"):\n            ids += 1\n        elif t.startswith((\"::\")):\n            elems += 1\n        elif t.startswith((\".\", \"[\", \":\")):\n            classes += 1\n        elif t != \"*\":\n            elems += 1\n    return ids, classes, elems\n\n\nline = input(\"Selector(s): \")\nfor sel in line.split(\",\"):\n    sel = sel.strip()\n    a, b, c = weight(sel)\n    total = 100 * a + 10 * b + c\n    print(\"%-20s ids %d, classes %d, elements %d -> %d\" % (sel, a, b, c, total))", vao: "p > em, .test #p11, p.test em.more, #menu li a:hover" },
        { p: { vi: "Thử: `#n12 > .test, p + em.test`; `h1, h2, h3, h4 > #new`.", en: "Try: `#n12 > .test, p + em.test`; `h1, h2, h3, h4 > #new`." } }
      ],
      giang: [["In a group A, B, each selector has its own weight.", "Trong nhóm A, B, mỗi bộ chọn có trọng số riêng."]],
      lenh: [["Work it out on paper first, then check.", "Tính trên giấy trước rồi mới kiểm tra."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Lớp giả viết với hai dấu hai chấm.", en: "A pseudo-class uses two colons.", dung: false, giai: { vi: "Lớp giả một dấu (:hover); phần tử giả hai dấu (::first-line).", en: "Pseudo-classes use one (:hover); pseudo-elements two (::first-line)." } },
          { vi: "CSS nội tuyến thắng mẫu có id.", en: "Inline CSS beats an id rule.", dung: true },
          { vi: "Mẫu viết sau luôn thắng.", en: "The last rule always wins.", dung: false, giai: { vi: "Chỉ khi cùng mức ưu tiên và cùng trọng số.", en: "Only with the same priority level and weight." } },
          { vi: "!important vượt lên trên trọng số.", en: "!important beats specificity.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2b. Cách tính trọng số", en: "Period 2 · 2b. Working out specificity" },
      tieu: { vi: "id 100 · lớp 10 · phần tử 1", en: "id 100 · class 10 · element 1" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Thành phần", en: "Part" }, { vi: "Ví dụ", en: "Example" }, { vi: "Giá trị", en: "Value" }],
            hang: [
              [{ vi: "Mã định danh", en: "id" }, "#p11, #menu", "100"],
              [{ vi: "Lớp, lớp giả, thuộc tính", en: "Class, pseudo-class, attribute" }, ".test, :hover, [type=\"text\"]", "10"],
              [{ vi: "Phần tử, phần tử giả", en: "Element, pseudo-element" }, "p, em, ::first-line", "1"],
              [{ vi: "Tất cả, dấu kết hợp", en: "Universal, combinators" }, "*, >, +", "0"]
            ] } },
          { hinh: "tin12-bai17/tin12-h17-2.svg", alt: "Tách bộ chọn thành từng thành phần để tính trọng số", chu: { vi: "Hình 17.2. Tách bộ chọn để tính trọng số", en: "Figure 17.2. Splitting a selector to work out its weight" } }],
          [{ bang: {
            dau: [{ vi: "Bộ chọn", en: "Selector" }, { vi: "Cách tính", en: "Sum" }, { vi: "Trọng số", en: "Weight" }],
            hang: [
              ["p > em", "1 + 1", "2"],
              [".test #p11", "10 + 100", "110"],
              ["p.test em.more", "2 + 20", "22"],
              ["p > em#p123", "2 + 100", "102"],
              ["a:hover", "1 + 10", "11"],
              ["#menu li a:hover", "100 + 2 + 10", "112"]
            ] } },
          { p: { vi: "Cộng thành một số đúng khi mỗi loại dưới 10 thành phần; quy tắc chính xác là so số id, rồi số lớp, rồi số phần tử.", en: "Adding works when each type has fewer than 10 parts; the exact rule compares ids, then classes, then elements." } }]
        ] }
      ],
      giang: [["Split the selector, count each part, then add.", "Tách bộ chọn, đếm từng thành phần rồi cộng."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Mẫu nào thắng? (Python)", en: "Which rule wins? (Python)" },
      khoi: [
        { p: { vi: "Gõ các mẫu cùng áp dụng cho một phần tử theo dạng `bộ chọn = màu`, cách nhau dấu |; viết `style` cho CSS nội tuyến. Chương trình xét !important, nội tuyến, trọng số, rồi thứ tự viết.", en: "Type rules that apply to one element as `selector = colour`, separated by |; write `style` for inline CSS. The program checks !important, inline, weight, then order." } },
        { py: "# Which rule wins? !important, inline style, specificity, then order\nimport re\nTOKEN = r\"#[\\w-]+|\\.[\\w-]+|\\[[^\\]]*\\]|::[\\w-]+|:[\\w-]+(?:\\([^)]*\\))?|[a-zA-Z][\\w-]*|\\*\"\n\n\ndef weight(sel):\n    w = 0\n    for t in re.findall(TOKEN, sel):\n        if t.startswith(\"#\"):\n            w += 100\n        elif t.startswith(\"::\"):\n            w += 1\n        elif t.startswith((\".\", \"[\", \":\")):\n            w += 10\n        elif t != \"*\":\n            w += 1\n    return w\n\n\nline = input(\"Rules (selector = colour), separated by | : \")\nbest = None\nkeys = []\nfor n, part in enumerate(line.split(\"|\"), 1):\n    sel, val = [x.strip() for x in part.split(\"=\", 1)]\n    imp = \"!important\" in val\n    val = val.replace(\"!important\", \"\").strip()\n    inline = sel == \"style\"\n    w = 0 if inline else weight(sel)\n    key = (imp, inline, w, n)\n    keys.append(key)\n    tag = \"inline style\" if inline else \"weight %d\" % w\n    print(\"Rule %d: %-16s %-8s %s%s\" % (n, sel, val, tag, \", !important\" if imp else \"\"))\n    if best is None or key > best[0]:\n        best = (key, n, val)\nkey, n, val = best\nif key[0]:\n    why = \"it has !important\"\nelif key[1]:\n    why = \"inline style beats every selector\"\nelif sum(1 for k in keys if k[:3] == key[:3]) > 1:\n    why = \"it is written last among rules with weight %d\" % key[2]\nelse:\n    why = \"its weight %d is the biggest\" % key[2]\nprint(\"Winner: rule %d -> %s, because %s.\" % (n, val, why))", vao: ".test = green | p = red" },
        { p: { vi: "Thử: `p = red | p = blue`; `p = red !important | #x = blue`; `#x = blue | style = orange`; `.do = red | .xanh = green`.", en: "Try: `p = red | p = blue`; `p = red !important | #x = blue`; `#x = blue | style = orange`; `.do = red | .xanh = green`." } }
      ],
      giang: [["Predict the winner and say why in English.", "Dự đoán mẫu thắng và nói lí do bằng tiếng Anh."]],
      lenh: [["Make the paragraph orange without using !important.", "Làm đoạn văn màu cam mà không dùng !important."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2c. Cascading, kế thừa, !important", en: "Period 2 · 2c. Cascade, inheritance, !important" },
      tieu: { vi: "Mẫu viết sau, giá trị kế thừa và !important", en: "The last rule, inherited values and !important" },
      khoi: [
        { cot: [
          [{ ma: "p     { color: red; }\np     { color: blue; }   /* cùng trọng số: xanh lam */\n.do   { color: red; }\n.xanh { color: green; }  /* class=\"xanh do\": xanh lá */" },
          { p: { vi: "Thứ tự tên lớp trong class=\"…\" không ảnh hưởng; chỉ thứ tự mẫu trong CSS có tác dụng (tệp liên kết sau tính là viết sau).", en: "The order of names in class=\"…\" does not matter; only the order of rules in CSS does (a file linked later counts as later)." } }],
          [{ ma: "<div id=\"khung\"><p>Xin chào</p></div>\n#khung { color: red; }  /* cho div */\np      { color: blue; } /* trực tiếp cho p: xanh lam */\n\np  { color: red !important; }\n#x { color: blue; }  /* <p id=\"x\"> vẫn đỏ */" },
          { p: { vi: "Giá trị kế thừa thua mọi mẫu áp dụng trực tiếp, dù mẫu của cha trọng số lớn. Không nên lạm dụng !important.", en: "An inherited value loses to any direct rule, however heavy the parent's rule. Do not overuse !important." } }]
        ] }
      ],
      giang: [["A direct rule always beats an inherited value.", "Mẫu trực tiếp luôn thắng giá trị kế thừa."]],
      hoiGV: [["When does the cascade rule apply?", "Khi nào áp dụng nguyên tắc thứ tự cuối cùng?", "Khi nhiều mẫu cùng đặt một thuộc tính cho một phần tử, cùng mức ưu tiên và cùng trọng số."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 3. Thực hành", en: "Period 2 · 3. Practice on the computer" },
      tieu: { vi: "Trang Giới thiệu HTML và CSS", en: "The Introducing HTML and CSS page" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Thư mục bai17 chứa html.png, css.png, bai17.html, bai17.css.", en: "A bai17 folder with html.png, css.png, bai17.html and bai17.css." },
            { vi: "h1 đỏ, căn giữa; h2 xanh lam.", en: "h1 red and centred; h2 blue." },
            { vi: "Thanh điều hướng căn phải, mục xếp ngang, có khung, nền; trỏ chuột thì chữ đỏ, nền cyan.", en: "Nav bar on the right, items in a row with a border and background; on hover red text on cyan." },
            { vi: "Đoạn ngay sau h2 chữ đỏ; logo ẩn, nhấn giữ dòng chữ trước ảnh thì ảnh hiện.", en: "The paragraph right after h2 is red; logos are hidden and appear while the line before them is pressed." }
          ] },
          { ma: "nav { text-align: right; }\nnav li { display: inline-block; }\nnav a { padding: 6px 14px; border: 1px solid green;\n        background-color: lightgreen; color: black; }\nnav a:hover { color: red; background-color: cyan; }\nh2 + p { color: red; }\nimg { display: none; }\n.img:active + img { display: block; }" }],
          [{ hinh: "tin12-bai17/tin12-h17-3.svg", alt: "Kết quả hiển thị trang thực hành", chu: { vi: "Hình 17.3. Kết quả hiển thị (mô phỏng)", en: "Figure 17.3. The result (simulated)" } },
          { bang: {
            dau: [{ vi: "Bộ chọn", en: "Selector" }, { vi: "Trọng số", en: "Weight" }],
            hang: [
              ["nav a", "2"],
              ["nav a:hover", "12"],
              ["img", "1"],
              [".img:active + img", "21"]
            ] } }]
        ] }
      ],
      giang: [["21 is bigger than 1, so the pressed line shows its picture.", "21 lớn hơn 1, nên dòng đang nhấn giữ làm ảnh hiện ra."]],
      lenh: [["Build the page and explain each weight.", "Làm trang và giải thích từng trọng số."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Lỗi thường gặp – Luyện tập", en: "Period 2 · Common mistakes and practice" },
      tieu: { vi: "Lỗi thường gặp và luyện tập", en: "Common mistakes and practice" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "a :hover (có dấu cách) khác hẳn a:hover.", en: "a :hover (with a space) is not a:hover." },
            { vi: "Nhầm : với ::.", en: "Mixing up : and ::." },
            { vi: "h2 + p khi giữa h2 và p còn thẻ khác: p không được chọn.", en: "h2 + p with another tag in between: p is not picked." },
            { vi: "Mẫu mới “không có tác dụng”: so trọng số, có thể đã có mẫu id mạnh hơn.", en: "A new rule “does nothing”: compare weights; an id rule may be stronger." },
            { vi: "color: !important red; phải viết color: red !important;.", en: "color: !important red; should be color: red !important;." }
          ] }],
          [{ p: { vi: "**Luyện tập.** Khác nhau giữa #p123 + p và h2#p123 + p?", en: "**Practice.** How do #p123 + p and h2#p123 + p differ?" } },
          { p: { vi: "#p123 + p: p ngay sau phần tử id p123 bất kì thẻ gì, trọng số 101. h2#p123 + p: chỉ khi phần tử đó là h2, trọng số 102, thắng nếu cả hai cùng áp dụng.", en: "#p123 + p: the p right after the element with id p123, any tag, weight 101. h2#p123 + p: only if that element is h2, weight 102, so it wins if both apply." } }]
        ] }
      ],
      giang: [["One space or one colon can change everything.", "Một dấu cách hay một dấu hai chấm có thể đổi hết."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Trọng số của một id?", en: "What is an id worth?" }, dap: { vi: "100.", en: "100." } },
          { cau: { vi: "Lớp giả nào cho liên kết đã mở?", en: "Which pseudo-class is an opened link?" }, chon: [{ vi: ":link", en: ":link" }, { vi: ":visited", en: ":visited" }, { vi: ":active", en: ":active" }], dung: 1, dap: { vi: ":visited.", en: ":visited." } },
          { cau: { vi: "Trọng số của p + em.test?", en: "What is the weight of p + em.test?" }, dap: { vi: "12.", en: "12." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "::before cần thuộc tính gì?", en: "Which property does ::before need?" }, dap: { vi: "content.", en: "content." } },
          { cau: { vi: "Mức ưu tiên cao nhất là gì?", en: "What is the highest priority?" }, dap: { vi: "!important.", en: "!important." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "HOVER", hang: [
          { dap: "HUNDRED", vt: 0, goiY: { vi: "Trọng số của một id, viết bằng chữ tiếng Anh.", en: "The weight of an id, as an English word." } },
          { dap: "FOCUS", vt: 1, goiY: { vi: "Lớp giả của ô nhập đang được gõ.", en: "The pseudo-class of a box being typed in." } },
          { dap: "VISITED", vt: 0, goiY: { vi: "Lớp giả của liên kết đã mở.", en: "The pseudo-class of an opened link." } },
          { dap: "ELEMENT", vt: 0, goiY: { vi: "Pseudo-… chỉ một phần của phần tử.", en: "Pseudo-… means part of an element." } },
          { dap: "IMPORTANT", vt: 4, goiY: { vi: "Từ khoá sau dấu ! cho mức ưu tiên cao nhất.", en: "The keyword after ! for top priority." } }
        ], loiKet: { vi: "HOVER – trạng thái trỏ chuột lên phần tử.", en: "HOVER – the state of the mouse over an element." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Lớp giả (:) là trạng thái; phần tử giả (::) là một phần của phần tử.", en: "A pseudo-class (:) is a state; a pseudo-element (::) is part of an element." },
          { vi: "!important → nội tuyến → media → trọng số → thứ tự cuối cùng → kế thừa → mặc định.", en: "!important → inline → media → specificity → cascade → inheritance → default." },
          { vi: "id 100; lớp, lớp giả, thuộc tính 10; phần tử, phần tử giả 1.", en: "id 100; class, pseudo-class, attribute 10; element, pseudo-element 1." }
        ] },
        { so: [
          { vi: "Luyện tập: in nghiêng và đóng khung các tên HTML, CSS bằng lớp ten.", en: "Practice: italicise and frame the names HTML and CSS with the class ten." },
          { vi: "Vận dụng: tìm hiểu :focus, :nth-child(), :not(), ::before, ::after, ::selection.", en: "Application: look up :focus, :nth-child(), :not(), ::before, ::after and ::selection." },
          { vi: "Chuẩn bị Bài 18. Thực hành tổng hợp thiết kế trang web.", en: "Prepare for Lesson 18. Web design practice." }
        ] }
      ],
      giang: [["tr:nth-child(even) gives a table striped rows.", "tr:nth-child(even) tạo các hàng xen màu cho bảng."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 18. Thực hành tổng hợp thiết kế trang web.", en: "See you in Lesson 18. Web design practice." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["If two rules give different colours, how does the browser choose?", "Nếu hai quy tắc cho màu khác nhau, trình duyệt chọn thế nào?", "By specificity, then the later rule (theo độ đặc hiệu, rồi quy tắc sau)."]]}, "7": {"g": [["A pseudo-class styles an element in a state, such as a link when the mouse is over it.", "Lớp giả định kiểu phần tử ở một trạng thái, như liên kết khi rê chuột lên."]], "t": [["pseudo-class", "/ˈsjuːdəʊ klɑːs/", "lớp giả"], ["hover", "/ˈhɒvə/", "rê chuột lên"], ["visited", "/ˈvɪzɪtɪd/", "đã truy cập"]]}, "8": {"g": [["A pseudo-element styles part of an element, such as the first letter.", "Phần tử giả định kiểu một phần của phần tử, như chữ cái đầu."]], "t": [["pseudo-element", "/ˈsjuːdəʊ ˈelɪmənt/", "phần tử giả"]]}, "9": {"q": [["Which is stronger, an id selector or a class selector?", "Bộ chọn id hay class mạnh hơn?", "The id selector (id)."]]}, "10": {"t": [["specificity", "/ˌspesɪˈfɪsəti/", "độ đặc hiệu"]], "m": "Cho HS tự tính điểm trước rồi so với chương trình."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"q": [["What is the specificity of #menu .item a?", "Độ đặc hiệu của #menu .item a là bao nhiêu?", "100 + 10 + 1 = 111"]]}, "13": {"m": "Cho từng cặp thi tìm quy tắc thắng nhanh nhất."}, "14": {"g": [["!important wins over normal rules, so use it rarely.", "!important thắng các quy tắc thường, nên hạn chế dùng."]]}, "15": {"l": [["Copy the images into the bai17 folder before you start.", "Chép ảnh vào thư mục bai17 trước khi bắt đầu."]]}, "16": {"q": [["Why doesn't a :hover work?", "Vì sao a :hover không chạy?", "There must be no space: a:hover (không có dấu cách)."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What is the difference between a pseudo-class and a pseudo-element?", "Lớp giả và phần tử giả khác nhau thế nào?", "A pseudo-class is a state; a pseudo-element is a part of an element."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
