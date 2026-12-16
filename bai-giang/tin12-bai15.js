/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 15. Tạo màu cho chữ và nền · Chủ đề 4 · 2 tiết (tiết 2 có thực hành trang Tim Berners-Lee)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai15.html (theo SGK Tin học 12 KNTT và bài giảng của thầy).
   Chưa đối chiếu với tệp PowerPoint Bài 15 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) và mã AI 12.C2.1 là tôi lấy theo các bài HTML trước;
   slide AI và hàm rgba() là phần mở rộng; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải.
   Hai chương trình Python tự viết, chỉ để minh hoạ: đổi màu giữa rgb(), mã hexa và hsl(); cho biết bộ chọn quan hệ (E F, E > F, E + F, E ~ F)
   chọn phần tử nào trong ví dụ Tim Berners-Lee (chỉ có các thẻ h1, p, em, strong).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai15/. */
window.BAI_GIANG = {
  ma: "tin12-bai15",
  tieuDe: { vi: "Bài 15. Tạo màu cho chữ và nền", en: "Lesson 15. Colouring text and backgrounds" },
  tomTat: "../tin-hoc/tin12-bai15.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 lí thuyết, tiết 2 thực hành (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Notepad++ (hoặc Visual Studio Code) và trình duyệt; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A lab with Notepad++ (or Visual Studio Code) and a browser; TV (or projector); this bilingual slideshow." },
        { vi: "Bảng 17 màu cơ bản CSS2.1; phiếu từ vựng và Worksheet 15 (Phụ lục 2, 3).", en: "The table of 17 basic CSS2.1 colours; the vocabulary handout and Worksheet 15 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi.", en: "Informatics 12 textbook (Applied Informatics), notebook." },
        { vi: "Ôn hệ đếm cơ số 16 (Tin học 10) và tính kế thừa của CSS (Bài 14).", en: "Revise base 16 (Informatics 10) and CSS inheritance (Lesson 14)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: tên màu, hue, saturation, lightness, background, border là tiếng Anh, học sinh vừa học CSS vừa học từ chỉ màu; bảng từ (slide 4), Worksheet 15. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên màu và thuộc tính bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 3: colour names, hue, saturation, lightness, background and border are English, so Ss learn CSS and colour words together; word list (slide 4), Worksheet 15. New classes: Level 2 – teach in Vietnamese and read colours and properties in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 15; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "hue", am: "/hjuː/", nghia: "vùng màu", cau: "A hue of 240 is blue." },
        { tu: "saturation", am: "/ˌsætʃəˈreɪʃn/", nghia: "độ bão hoà", cau: "Zero saturation turns a colour gray." },
        { tu: "lightness", am: "/ˈlaɪtnəs/", nghia: "độ sáng", cau: "A lightness of 100% is white." },
        { tu: "hexadecimal", am: "/ˌheksəˈdesɪml/", nghia: "hệ thập lục phân (hệ 16)", cau: "#FF0000 is a hexadecimal colour code." },
        { tu: "background", am: "/ˈbækɡraʊnd/", nghia: "nền", cau: "The page has a light yellow background." },
        { tu: "border", am: "/ˈbɔːdə/", nghia: "khung viền", cau: "Each paragraph has a teal border." },
        { tu: "descendant", am: "/dɪˈsendənt/", nghia: "con cháu", cau: "p strong picks every strong that is a descendant of p." },
        { tu: "sibling", am: "/ˈsɪblɪŋ/", nghia: "anh em (cùng cha)", cau: "h1 + p picks the paragraph that is the next sibling of h1." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả màu", en: "Describing a colour" }, mau: ["This colour has a hue of 120, full saturation and 50% lightness.", "Its hex code is #FFA500."] },
          { chucNang: { vi: "Mô tả quan hệ phần tử", en: "Describing element relations" }, mau: ["strong is a direct child of p.", "The second p is a later sibling of h1."] },
          { chucNang: { vi: "Giải thích phần tử được chọn", en: "Explaining what is picked" }, mau: ["Only CERN is red because it comes right after em.", "The rule styles F, not E."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên màu, đọc kết quả hai chương trình và khi giải thích bộ chọn quan hệ.", en: "Ss use English when they read colour names and program results and when they explain relationship selectors." }
      },
      c4: {
        content: { vi: "Hệ màu RGB, mã hexa, hệ màu HSL, tên màu; color, background-color, border; bộ chọn E F, E > F, E + F, E ~ F.", en: "The RGB system, hex codes, the HSL system, colour names; color, background-color, border; the selectors E F, E > F, E + F, E ~ F." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả màu, quan hệ phần tử và giải thích phần tử được chọn.", en: "Use the frames in b) to describe colours and element relations and explain what is picked." },
        cognition: { vi: "Đổi số giữa hệ 10 và hệ 16; suy luận trên cây phần tử.", en: "Convert between base 10 and base 16; reason on the element tree." },
        culture: { vi: "Tim Berners-Lee, CERN và World Wide Web; chọn màu dễ đọc cho mọi người.", en: "Tim Berners-Lee, CERN and the World Wide Web; choosing colours everyone can read." }
      },
      phieu: {
        tomTat: [
          "RGB: rgb(r, g, b) with 0–255, or #rrggbb in base 16; 256 x 256 x 256 = 16,777,216 colours.",
          "HSL: hsl(hue 0–360, saturation %, lightness %). CSS also has about 140 colour names.",
          "color sets the text colour, background-color the background, border the width, style and colour of the frame; border is not inherited.",
          "E F descendant; E > F direct child; E + F next sibling; E ~ F later sibling. The rule styles F."
        ],
        viDu: {
          de: "Write rgb(255, 165, 0) as a hex code.",
          buoc: [
            "Step 1 – 255 = 15 x 16 + 15, so 255 = FF.",
            "Step 2 – 165 = 10 x 16 + 5, so 165 = A5; 0 = 00.",
            "Step 3 – Join the pairs: #FFA500 (orange)."
          ]
        },
        cau: [
          { loai: "chon", de: "Which selector picks only the strong that comes right after em?", chon: ["em strong", "em > strong", "em + strong", "em, strong"], dung: 2, dap: "C. E + F picks F that is the next sibling of E." },
          { loai: "ghep", de: "Match each colour with its hex code.", cap: [["red", "#FF0000"], ["lime", "#00FF00"], ["blue", "#0000FF"], ["white", "#FFFFFF"]], dap: "1 – #FF0000; 2 – #00FF00; 3 – #0000FF; 4 – #FFFFFF." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "color: FF0000; works without #.", dung: false }, { en: "#F00 is the same as #FF0000.", dung: true }, { en: "A border on p also appears around the strong inside it.", dung: false }, { en: "hsl(0, 0%, 50%) is a gray.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "How many grays (black and white included) are there in RGB?", dap: "256, because R = G = B and each can be 0 to 255." },
          { loai: "giaiThich", de: "Explain in English the difference between p strong and p, strong.", dap: "p strong styles strong inside p; p, strong styles every p and every strong." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 15; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Viết đúng màu theo rgb(), mã hexa, hsl() và tên màu.", en: "Writes colours correctly with rgb(), hex, hsl() and names." },
          { vi: "Đặt được màu chữ, màu nền, khung viền.", en: "Sets text colour, background and border." },
          { vi: "Dùng và giải thích được bốn bộ chọn quan hệ.", en: "Uses and explains the four relationship selectors." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng hue, saturation, lightness, sibling, descendant.", en: "Uses hue, saturation, lightness, sibling and descendant correctly." },
          { vi: "Giải thích bằng because, only.", en: "Explains with because and only." }
        ],
        exit: [
          { vi: "Viết mẫu: trang nền vàng nhạt, chữ navy.", en: "Write a rule: light yellow page, navy text." },
          { vi: "h1 + p chọn phần tử nào?", en: "What does h1 + p pick?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: ba cách viết, một màu", en: "Warm-up: three codes, one colour" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy một màu có nhiều cách viết.", en: "Know the objectives; meet the key words; see that one colour has several codes." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Do these three rules give the same colour?", "Ba mẫu này có cho cùng một màu không?"]] },
          thucHien: { vi: "Cặp đôi dự đoán; chơi ghép thẻ.", en: "Pairs predict; they play the matching game.", noi: [["I think they are all purple.", "Em nghĩ cả ba đều màu tím."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["One colour can be written in different ways.", "Một màu có thể viết nhiều cách."]] },
          ketLuan: { vi: "GV dẫn vào các hệ màu.", en: "T leads in to the colour systems.", noi: [["Let's meet RGB and HSL.", "Cùng tìm hiểu RGB và HSL."]] }
        } },
      { ten: { vi: "Hệ màu và thuộc tính màu", en: "Colour systems and colour properties" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Viết màu theo RGB, hexa, HSL, tên màu; đặt màu chữ, nền, khung viền.", en: "Write colours in RGB, hex, HSL and names; set text colour, background and border." },
        noiDung: { vi: "RGB, mã hexa; HSL, tên màu; color, background-color, border; chương trình đổi màu.", en: "RGB and hex; HSL and names; color, background-color, border; the colour converter." },
        sanPham: { vi: "Bảng đổi màu; các mẫu định dạng màu tự viết.", en: "Colour conversion tables; self-written colour rules." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng RGB (slide 7), HSL và tên màu (slide 8), thuộc tính màu (slide 9), chạy chương trình (slide 10).", en: "T explains RGB (slide 7), HSL and names (slide 8) and the colour properties (slide 9) and runs the program (slide 10).", noi: [["255 in base 16 is FF.", "255 viết ở hệ 16 là FF."]] },
          thucHien: { vi: "HS đổi màu, viết mẫu định dạng màu.", en: "Ss convert colours and write colour rules.", noi: [["The hue of red is zero.", "Vùng màu của màu đỏ là 0."]] },
          baoCao: { vi: "HS trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Ss present; the class plays true/false (slide 11).", noi: [["border is not inherited.", "border không được kế thừa."]] },
          ketLuan: { vi: "GV chốt các cách viết màu.", en: "T sums up the ways to write colours.", noi: [["Do not forget the hash sign.", "Đừng quên dấu thăng."]] }
        } },
      { ten: { vi: "Bộ chọn quan hệ; thực hành trang Tim Berners-Lee", en: "Relationship selectors; the Tim Berners-Lee page" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Dùng được E F, E > F, E + F, E ~ F; định dạng màu một trang theo yêu cầu.", en: "Use E F, E > F, E + F, E ~ F; colour a page to a brief." },
        noiDung: { vi: "Bảng bốn bộ chọn; Hoạt động; chương trình chọn phần tử; câu hỏi; thực hành; lỗi thường gặp, luyện tập.", en: "The four selectors; the Activity; the selector program; questions; practice; common mistakes and exercises." },
        sanPham: { vi: "Tệp tim-berners-lee.html đã định dạng màu.", en: "tim-berners-lee.html with colours." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng bốn bộ chọn (slide 12), chạy chương trình (slide 13), nêu câu hỏi (slide 14), giao thực hành (slide 15), luyện tập (slide 16).", en: "T explains the four selectors (slide 12), runs the program (slide 13), asks questions (slide 14) and sets the practice (slide 15) and exercises (slide 16).", noi: [["The rule styles the last element in the selector.", "Mẫu áp dụng cho phần tử đứng cuối bộ chọn."]] },
          thucHien: { vi: "HS dự đoán phần tử được chọn, làm trang trên máy.", en: "Ss predict what is picked and build the page.", noi: [["em + strong picks Tim Berners-Lee only.", "em + strong chỉ chọn Tim Berners-Lee."]] },
          baoCao: { vi: "Vài HS chiếu trang, giải thích mẫu.", en: "Some Ss show their pages and explain their rules.", noi: [["HTML has no yellow background because no em comes before it.", "HTML không có nền vàng vì trước nó không có em."]] },
          ketLuan: { vi: "GV chốt bốn quan hệ.", en: "T sums up the four relations.", noi: [["Space, greater than, plus, tilde.", "Dấu cách, dấu lớn hơn, dấu cộng, dấu ngã."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ COLOR.", en: "A 6-box game; the COLOR crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá COLOR.", en: "Mystery box answers; the keyword COLOR." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; bảng 17 màu; Vận dụng: bộ chọn nhiều cấp; chuẩn bị Bài 16.", en: "Key points; the 17-colour table; Application: multi-level selectors; preparing for Lesson 16." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 16 (slide 20).", en: "T comments and asks Ss to prepare Lesson 16 (slide 20).", noi: [["Next lesson we style boxes.", "Bài sau ta định dạng khung."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính", en: "Topic 4. Solving problems with the help of computers" },
      tieu: { vi: "Bài 15. Tạo màu cho chữ và nền", en: "Lesson 15. Colouring text and backgrounds" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Today our pages get colour.", "Chào cả lớp. Hôm nay trang web của ta có màu sắc."],
        ["We also learn selectors based on family relations.", "Ta cũng học các bộ chọn theo quan hệ họ hàng."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết các cách biểu diễn màu: RGB, mã hexa, HSL và tên màu.", en: "Know how CSS writes colours: RGB, hex codes, HSL and names." },
          { vi: "Đặt được màu chữ, màu nền, màu khung viền.", en: "Set text colour, background colour and border colour." },
          { vi: "Hiểu và dùng được bộ chọn quan hệ: E F, E > F, E + F, E ~ F.", en: "Understand and use relationship selectors: E F, E > F, E + F, E ~ F." }
        ] }
      ],
      giang: [["By the end, you can pick exactly the element you want to colour.", "Cuối bài, em chọn đúng phần tử muốn tô màu."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Chọn màu chữ và nền tương phản để ai cũng đọc được.", en: "Choose contrasting text and background colours so everyone can read." }],
            [{ vi: "AI", en: "AI" }, "12.C2.1", { vi: "Nhờ AI gợi ý bảng màu cho trang, rồi tự đổi mã và kiểm tra trên trình duyệt.", en: "Ask AI for a colour palette, then convert the codes and check them in a browser." }]
          ] } }
      ],
      giang: [["Good colour choices help everyone read your page.", "Chọn màu tốt giúp mọi người đọc được trang của em."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["hue", "/hjuː/", "vùng màu"],
            ["saturation", "/ˌsætʃəˈreɪʃn/", "độ bão hoà"],
            ["lightness", "/ˈlaɪtnəs/", "độ sáng"],
            ["hexadecimal", "/ˌheksəˈdesɪml/", "hệ thập lục phân (hệ 16)"],
            ["background", "/ˈbækɡraʊnd/", "nền"],
            ["border", "/ˈbɔːdə/", "khung viền"],
            ["descendant", "/dɪˈsendənt/", "con cháu"],
            ["sibling", "/ˈsɪblɪŋ/", "anh em (cùng cha)"]
          ] } }
      ],
      tu: [["sibling", "/ˈsɪblɪŋ/", "anh em"], ["hue", "/hjuː/", "vùng màu"]],
      giang: [["HSL stands for hue, saturation and lightness.", "HSL là viết tắt của hue, saturation và lightness."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Ba mẫu này có cùng một màu chữ không?", en: "Do these three rules give the same colour?" },
      khoi: [
        { cot: [
          [{ ma: "h1 {color: rgb(128, 0, 128);}\nh1 {color: #800080;}\nh1 {color: hsl(300, 100%, 25.1%);}" }],
          [{ hoi: { cau: { vi: "Ba mẫu cho màu chữ thế nào?", en: "What colour do the three rules give?" }, chon: [{ vi: "Ba màu khác nhau", en: "Three different colours" }, { vi: "Cùng màu tím (purple)", en: "The same purple" }, { vi: "Mẫu thứ ba bị lỗi", en: "The third rule is an error" }], dung: 1, giai: { vi: "Cùng màu tím: hàm rgb(), mã hexa (RGB viết ở hệ 16) và hàm hsl(); viết color: purple; cũng được.", en: "The same purple: rgb(), a hex code (RGB in base 16) and hsl(); color: purple; works too." } } }]
        ] }
      ],
      giang: [["One colour, many ways to write it.", "Một màu, nhiều cách viết."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["hue", "vùng màu"],
          ["saturation", "độ bão hoà"],
          ["lightness", "độ sáng"],
          ["background", "nền"],
          ["border", "khung viền"],
          ["sibling", "anh em"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1a. Hệ màu RGB", en: "Period 1 · 1a. The RGB system" },
      tieu: { vi: "Pha màu từ Red, Green, Blue", en: "Mixing Red, Green and Blue" },
      khoi: [
        { cot: [
          [{ p: { vi: "Mỗi thành phần nhận giá trị nguyên 0–255 (8 bit), nên có 256 × 256 × 256 = 16 777 216 màu.", en: "Each part is a whole number from 0 to 255 (8 bits), so there are 256 × 256 × 256 = 16,777,216 colours." } },
          { bang: {
            dau: [{ vi: "Cách viết", en: "Form" }, { vi: "Ý nghĩa", en: "Meaning" }, { vi: "Ví dụ (cam)", en: "Example (orange)" }],
            hang: [
              ["rgb(r, g, b)", { vi: "r, g, b từ 0 đến 255", en: "r, g, b from 0 to 255" }, "rgb(255, 165, 0)"],
              ["rgb(r%, g%, b%)", { vi: "Phần trăm của 255", en: "Percent of 255" }, "rgb(100%, 65%, 0%)"],
              ["#rrggbb", { vi: "2 chữ số hệ 16, 00 đến FF", en: "2 base-16 digits, 00 to FF" }, "#FFA500"]
            ] } }],
          [{ p: { vi: "255 = FF, 165 = A5, 0 = 00, nên rgb(255, 165, 0) = #FFA500. Mã hexa không phân biệt hoa thường; viết gọn #F00 = #FF0000.", en: "255 = FF, 165 = A5, 0 = 00, so rgb(255, 165, 0) = #FFA500. Hex codes ignore case; #F00 is short for #FF0000." } },
          { p: { vi: "Mở rộng: rgba(255, 0, 0, 0.5) là đỏ trong suốt một nửa (a từ 0 đến 1).", en: "Extension: rgba(255, 0, 0, 0.5) is red at half opacity (a from 0 to 1)." } }]
        ] }
      ],
      giang: [["Two hex digits make one byte: 00 to FF.", "Hai chữ số hệ 16 là một byte: 00 đến FF."]],
      hoiGV: [["How many grays are there in RGB?", "Trong RGB có bao nhiêu màu xám?", "256 màu, vì R = G = B, mỗi giá trị từ 0 đến 255 (kể cả đen, trắng)."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1b, c. Hệ màu HSL và tên màu", en: "Period 1 · 1b, c. HSL and colour names" },
      tieu: { vi: "hsl(vùng màu, độ bão hoà, độ sáng)", en: "hsl(hue, saturation, lightness)" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Hue:** góc 0–360; 0 đỏ, 120 xanh lục, 240 xanh lam.", en: "**Hue:** an angle 0–360; 0 red, 120 green, 240 blue." },
            { vi: "**Saturation:** 0% thành xám, 100% màu đầy đủ nhất.", en: "**Saturation:** 0% gray, 100% full colour." },
            { vi: "**Lightness:** 0% đen, 100% trắng, 50% màu chuẩn nhất.", en: "**Lightness:** 0% black, 100% white, 50% the purest colour." }
          ] },
          { hinh: "tin12-bai15/tin12-h15-1.svg", alt: "Hệ màu HSL", chu: { vi: "Hình 15.1. Hệ màu HSL", en: "Figure 15.1. The HSL system" } }],
          [{ bang: {
            dau: [{ vi: "Màu", en: "Colour" }, "Hexa", "HSL"],
            hang: [
              ["red", "#FF0000", "hsl(0, 100%, 50%)"],
              ["yellow", "#FFFF00", "hsl(60, 100%, 50%)"],
              ["lime", "#00FF00", "hsl(120, 100%, 50%)"],
              ["cyan", "#00FFFF", "hsl(180, 100%, 50%)"],
              ["blue", "#0000FF", "hsl(240, 100%, 50%)"],
              ["magenta", "#FF00FF", "hsl(300, 100%, 50%)"]
            ] } },
          { p: { vi: "Tên màu: CSS2.1 có 17 màu cơ bản, CSS3 khoảng 140 (powderblue, tomato, gold…). green là xanh lục tối rgb(0, 128, 0); xanh lục tươi là lime.", en: "Names: CSS2.1 has 17 basic colours, CSS3 about 140 (powderblue, tomato, gold…). green is dark rgb(0, 128, 0); bright green is lime." } }]
        ] }
      ],
      giang: [["The six basic colours differ only in hue, 60 degrees apart.", "Sáu màu cơ bản chỉ khác vùng màu, cách nhau 60 độ."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1d. Màu chữ, nền và khung viền", en: "Period 1 · 1d. Text, background and border colours" },
      tieu: { vi: "color, background-color, border", en: "color, background-color, border" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Thuộc tính", en: "Property" }, { vi: "Ý nghĩa", en: "Meaning" }, { vi: "Ví dụ", en: "Example" }],
            hang: [
              ["color", { vi: "Màu chữ", en: "Text colour" }, "color: navy;"],
              ["background-color", { vi: "Màu nền", en: "Background colour" }, "background-color: #FFFFE0;"],
              ["border", { vi: "Độ dày, kiểu nét, màu", en: "Width, style, colour" }, "border: 2px solid teal;"]
            ] } },
          { ma: "body {color: navy; background-color: #FFFFE0;}\np {border: 2px solid teal;}\nstrong {color: white; background-color: red;}" }],
          [{ p: { vi: "Trang nền vàng nhạt, chữ xanh đậm; đoạn văn có khung xanh mòng két; chữ đậm trắng trên nền đỏ.", en: "A light yellow page with navy text; paragraphs with a teal border; bold words white on red." } },
          { p: { vi: "color được kế thừa; **border không kế thừa**; background-color không kế thừa nhưng nền con trong suốt nên vẫn thấy nền cha.", en: "color is inherited; **border is not**; background-color is not either, but a child's background is transparent, so the parent's shows through." } },
          { hoi: { cau: { vi: "Đổi khung của p thành nét đứt màu tím?", en: "Make the p border dashed and purple?" }, chon: [{ vi: "p {border: 2px dashed purple;}", en: "p {border: 2px dashed purple;}" }, { vi: "p {color: dashed purple;}", en: "p {color: dashed purple;}" }], dung: 0, giai: { vi: "Khung chỉ bao quanh p; strong, em bên trong không có khung vì border không kế thừa.", en: "The border goes round p only; strong and em inside get none, because border is not inherited." } } }]
        ] }
      ],
      giang: [["A border needs width, style and colour.", "Khung viền cần độ dày, kiểu nét và màu."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Đổi màu rgb(), hexa, hsl() (Python)", en: "Converting rgb(), hex and hsl() (Python)" },
      khoi: [
        { p: { vi: "Gõ một màu dạng rgb(…) hoặc mã hexa. Chương trình đổi sang hai cách còn lại và báo lỗi: thiếu #, giá trị lớn hơn 255, mã sai số chữ số.", en: "Type a colour as rgb(…) or a hex code. The program converts it to the other two forms and reports errors: no #, values over 255, a wrong number of digits." } },
        { py: "# Convert a CSS colour between rgb(), #hex and hsl()\nc = input(\"Colour (rgb(...) or #hex): \").strip().lower().replace(\" \", \"\")\nrgb = None\nif c.startswith(\"rgb(\") and c.endswith(\")\"):\n    nums = [int(x) for x in c[4:-1].split(\",\")]\n    if len(nums) != 3 or max(nums) > 255 or min(nums) < 0:\n        print(\"Error: rgb() needs three whole numbers from 0 to 255.\")\n    else:\n        rgb = nums\nelif c.startswith(\"#\"):\n    h = c[1:]\n    if len(h) == 3:\n        h = h[0] * 2 + h[1] * 2 + h[2] * 2\n    if len(h) != 6:\n        print(\"Error: a hex code needs 3 or 6 digits after #.\")\n    else:\n        rgb = [int(h[i:i + 2], 16) for i in (0, 2, 4)]\nelse:\n    print(\"Error: start with rgb( or # (color: FF0000; is ignored).\")\nif rgb:\n    r, g, b = rgb\n    print(\"RGB: rgb(%d, %d, %d)\" % (r, g, b))\n    print(\"Hex: #%02X%02X%02X\" % (r, g, b))\n    mx, mn = max(rgb) / 255, min(rgb) / 255\n    light = (mx + mn) / 2\n    if mx == mn:\n        hue, sat = 0, 0\n    else:\n        d = mx - mn\n        sat = d / (1 - abs(2 * light - 1))\n        rr, gg, bb = r / 255, g / 255, b / 255\n        if mx == rr:\n            hue = 60 * (((gg - bb) / d) % 6)\n        elif mx == gg:\n            hue = 60 * ((bb - rr) / d + 2)\n        else:\n            hue = 60 * ((rr - gg) / d + 4)\n    print(\"HSL: hsl(%d, %d%%, %.1f%%)\" % (round(hue), round(sat * 100), light * 100))\n    if r == g == b:\n        print(\"R = G = B, so this is a gray (one of 256 grays).\")", vao: "rgb(255, 165, 0)" },
        { p: { vi: "Thử: `#800080`; `#F00`; `rgb(128, 128, 128)`; `FF0000`; `#FF00`.", en: "Try: `#800080`; `#F00`; `rgb(128, 128, 128)`; `FF0000`; `#FF00`." } }
      ],
      giang: [["#800080 gives hsl(300, 100%, 25.1%), the purple from the warm-up.", "#800080 cho hsl(300, 100%, 25.1%), màu tím ở phần khởi động."]],
      lenh: [["Convert three colours you like.", "Đổi ba màu em thích."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "color: FF0000; vẫn cho màu đỏ.", en: "color: FF0000; still gives red.", dung: false, giai: { vi: "Thiếu dấu #, khai báo bị bỏ qua.", en: "Without #, the declaration is ignored." } },
          { vi: "#F00 giống #FF0000.", en: "#F00 is the same as #FF0000.", dung: true },
          { vi: "Trong CSS, green là màu xanh lục tươi nhất.", en: "In CSS, green is the brightest green.", dung: false, giai: { vi: "Xanh lục tươi là lime; green là rgb(0, 128, 0).", en: "Bright green is lime; green is rgb(0, 128, 0)." } },
          { vi: "hsl(120, 100, 50) thiếu dấu %, bị bỏ qua.", en: "hsl(120, 100, 50) lacks % signs and is ignored.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Bộ chọn quan hệ", en: "Period 2 · 2. Relationship selectors" },
      tieu: { vi: "E F, E > F, E + F, E ~ F", en: "E F, E > F, E + F, E ~ F" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Bộ chọn", en: "Selector" }, { vi: "Quan hệ", en: "Relation" }, { vi: "Áp dụng cho", en: "Styles" }],
            hang: [
              [{ vi: "E F (dấu cách)", en: "E F (space)" }, { vi: "Con cháu", en: "Descendant" }, { vi: "Mọi F là con, cháu của E", en: "Every F inside E at any level" }],
              ["E > F", { vi: "Cha con trực tiếp", en: "Direct child" }, { vi: "Mọi F là con trực tiếp của E", en: "Every F that is a direct child of E" }],
              ["E + F", { vi: "Anh em liền kề", en: "Next sibling" }, { vi: "F ngay sau E, cùng cha", en: "F right after E, same parent" }],
              ["E ~ F", { vi: "Anh em", en: "Later sibling" }, { vi: "Mọi F sau E, cùng cha", en: "Every F after E, same parent" }]
            ] } },
          { p: { vi: "Cả bốn trường hợp, mẫu áp dụng cho **F** (phần tử đứng cuối).", en: "In all four, the rule styles **F** (the last element)." } }],
          [{ p: { vi: "**Hoạt động.** Với mẫu em ~ strong {color: red;}, những chữ nào màu đỏ?", en: "**Activity.** With em ~ strong {color: red;}, which words are red?" } },
          { ma: "<h1>Lịch sử World Wide Web</h1>\n<p>Năm 1989, <em>nhà khoa học</em>\n<strong>Tim Berners-Lee</strong> đề xuất ý tưởng\nWorld Wide Web khi làm việc tại <strong>CERN</strong>.</p>\n<p>Trang web đầu tiên ra đời năm 1991.</p>" },
          { p: { vi: "Đáp án: “Tim Berners-Lee” và “CERN” (hai strong đứng sau em, cùng cha p); chữ trong em không đổi màu.", en: "Answer: Tim Berners-Lee and CERN (two strong elements after em, same parent p); the em text does not change." } }]
        ] }
      ],
      giang: [["Space means inside; greater-than means directly inside.", "Dấu cách là nằm trong; dấu lớn hơn là nằm trực tiếp trong."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Bộ chọn chọn phần tử nào? (Python)", en: "Which elements does a selector pick? (Python)" },
      khoi: [
        { p: { vi: "Chương trình dựng sẵn cây của ví dụ: h1, p1 (chứa em, strong1, strong2), p2. Gõ một bộ chọn quan hệ chỉ dùng các thẻ h1, p, em, strong; chương trình liệt kê các phần tử được chọn.", en: "The program holds the example tree: h1, p1 (with em, strong1, strong2), p2. Type a relationship selector using only h1, p, em and strong; it lists the elements picked." } },
        { py: "# Which elements does a relationship selector pick?\n# Page: <h1> then <p1> holding em, strong1, strong2, then <p2>\ntree = [(\"h1\", \"body\", \"h1 (heading)\"),\n        (\"p\", \"body\", \"p1 (first paragraph)\"),\n        (\"em\", \"p1\", \"em (nha khoa hoc)\"),\n        (\"strong\", \"p1\", \"strong1 (Tim Berners-Lee)\"),\n        (\"strong\", \"p1\", \"strong2 (CERN)\"),\n        (\"p\", \"body\", \"p2 (second paragraph)\")]\nids = [\"h1\", \"p1\", \"em\", \"s1\", \"s2\", \"p2\"]\nsel = input(\"Selector (E F, E > F, E + F, E ~ F): \").split()\nif len(sel) == 2:\n    e, op, f = sel[0], \" \", sel[1]\nelse:\n    e, op, f = sel\npicked = []\nfor i, (tag, parent, name) in enumerate(tree):\n    if tag != f:\n        continue\n    for j, (tag2, parent2, name2) in enumerate(tree):\n        if tag2 != e:\n            continue\n        own = ids[j]\n        if op in (\" \", \">\") and parent == own:\n            ok = True\n        elif op == \"+\" and parent == parent2 and j == max([k for k in range(i) if tree[k][1] == parent] or [-1]):\n            ok = True\n        elif op == \"~\" and parent == parent2 and j < i:\n            ok = True\n        else:\n            ok = False\n        if ok:\n            picked.append(name)\n            break\nprint(\"Relation:\", {\" \": \"descendant\", \">\": \"direct child\", \"+\": \"next sibling\", \"~\": \"later sibling\"}[op])\nif picked:\n    for name in picked:\n        print(\"  picks\", name)\nelse:\n    print(\"  picks nothing\")\nprint(\"The rule styles only\", f, \"(the last element in the selector).\")", vao: "em ~ strong" },
        { p: { vi: "Thử: `em + strong`; `p > strong`; `h1 + p`; `h1 ~ p`; `strong + strong`.", en: "Try: `em + strong`; `p > strong`; `h1 + p`; `h1 ~ p`; `strong + strong`." } }
      ],
      giang: [["Predict first, then check with the program.", "Dự đoán trước, rồi kiểm tra bằng chương trình."]],
      lenh: [["Find a selector that picks only CERN.", "Tìm bộ chọn chỉ chọn CERN."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Câu hỏi · Questions", en: "Period 2 · Questions" },
      tieu: { vi: "Thay mẫu em ~ strong thì sao?", en: "What if we change em ~ strong?" },
      khoi: [
        { cot: [
          [{ hinh: "tin12-bai15/tin12-h15-2.svg", alt: "Cây phần tử của ví dụ và các phần tử được chọn", chu: { vi: "Hình 15.2. Cây phần tử của ví dụ (strong① là Tim Berners-Lee, strong② là CERN)", en: "Figure 15.2. The element tree (strong 1 is Tim Berners-Lee, strong 2 is CERN)" } }],
          [{ ds: [
            { vi: "**p > strong:** không đổi, cả hai strong là con trực tiếp của p.", en: "**p > strong:** no change; both strong elements are direct children of p." },
            { vi: "**em + strong:** chỉ “Tim Berners-Lee”; trước “CERN” là strong chứ không phải em. Chữ thường xen giữa không làm mất quan hệ liền kề.", en: "**em + strong:** only Tim Berners-Lee; before CERN comes a strong, not an em. Plain text in between does not break the next-sibling link." },
            { vi: "**p strong:** không đổi, cả hai strong là con cháu của p.", en: "**p strong:** no change; both strong elements are descendants of p." }
          ] },
          { p: { vi: "E F và E > F giống nhau khi mọi F trong E đều là con trực tiếp của E.", en: "E F and E > F act the same when every F in E is a direct child of E." } }]
        ] }
      ],
      giang: [["Look at the tree: who is the parent, who are the siblings?", "Nhìn cây: ai là cha, ai là anh em?"]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 3. Thực hành", en: "Period 2 · 3. Practice on the computer" },
      tieu: { vi: "Trang Tim Berners-Lee và World Wide Web", en: "The Tim Berners-Lee and the World Wide Web page" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Cả trang nền vàng nhạt, chữ navy.", en: "Whole page: light yellow background, navy text." },
            { vi: "Tiêu đề chữ trắng trên nền teal, căn giữa.", en: "Heading: white text on teal, centred." },
            { vi: "Đoạn văn có khung teal 2px; đoạn ngay sau tiêu đề có nền xanh nhạt.", en: "Paragraphs: 2px teal border; the one right after the heading has a light blue background." },
            { vi: "Chữ đậm trong đoạn văn màu đỏ; strong ngay sau em thêm nền vàng.", en: "Bold words in paragraphs are red; a strong right after em also gets a yellow background." }
          ] },
          { ma: "body {background-color: #FFFBEA; color: navy;}\nh1 {color: white; background-color: teal;\n    text-align: center;}\np {border: 2px solid teal;}\nh1 + p {background-color: hsl(180, 60%, 92%);}\np strong {color: red;}\nem + strong {background-color: yellow;}" }],
          [{ hinh: "tin12-bai15/tin12-h15-3.svg", alt: "Kết quả thực hành", chu: { vi: "Hình 15.3. Kết quả thực hành (mô phỏng)", en: "Figure 15.3. The practice result (simulated)" } },
          { p: { vi: "Lưu tim-berners-lee.html (UTF-8). “HTML” ở đoạn hai chỉ đỏ, không nền vàng, vì trước nó không có em.", en: "Save tim-berners-lee.html (UTF-8). HTML in paragraph two is red with no yellow, because no em comes before it." } }]
        ] }
      ],
      giang: [["hsl(180, 60%, 92%) is a light colour with the same hue as teal.", "hsl(180, 60%, 92%) là màu nhạt cùng vùng màu với teal."]],
      lenh: [["Build the page, then check each requirement.", "Làm trang rồi kiểm tra từng yêu cầu."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Lỗi thường gặp – Luyện tập", en: "Period 2 · Common mistakes and practice" },
      tieu: { vi: "Lỗi thường gặp và luyện tập", en: "Common mistakes and practice" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Quên # trước mã hexa; viết giá trị RGB lớn hơn 255 hoặc #FF00.", en: "No # before a hex code; RGB values over 255 or #FF00." },
            { vi: "Thiếu % trong hsl(120, 100, 50).", en: "Missing % in hsl(120, 100, 50)." },
            { vi: "Nhầm E F (con cháu) với E, F (định dạng chung).", en: "Mixing up E F (descendant) and E, F (both)." },
            { vi: "Tưởng E + F định dạng cả E: chỉ F.", en: "Thinking E + F styles E too: only F." },
            { vi: "Màu chữ và nền quá giống nhau, khó đọc.", en: "Text and background too similar to read." }
          ] }],
          [{ p: { vi: "**Luyện tập.** Viết mã hexa của: black, white, navy, teal, maroon.", en: "**Practice.** Write the hex codes of black, white, navy, teal and maroon." } },
          { p: { vi: "#000000, #FFFFFF, #000080, #008080, #800000.", en: "#000000, #FFFFFF, #000080, #008080, #800000." } }]
        ] }
      ],
      giang: [["Check the contrast: dark text on a light background.", "Kiểm tra độ tương phản: chữ tối trên nền sáng."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "RGB có bao nhiêu màu?", en: "How many colours does RGB have?" }, dap: { vi: "256 × 256 × 256 = 16 777 216.", en: "256 × 256 × 256 = 16,777,216." } },
          { cau: { vi: "hsl(240, 100%, 50%) là màu gì?", en: "What colour is hsl(240, 100%, 50%)?" }, chon: [{ vi: "Đỏ", en: "Red" }, { vi: "Xanh lục", en: "Green" }, { vi: "Xanh lam", en: "Blue" }], dung: 2, dap: { vi: "Xanh lam (blue).", en: "Blue." } },
          { cau: { vi: "Thuộc tính nào đặt màu nền?", en: "Which property sets the background colour?" }, dap: { vi: "background-color.", en: "background-color." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "h1 + p chọn phần tử nào?", en: "What does h1 + p pick?" }, dap: { vi: "Đoạn p đứng ngay sau h1, cùng cha.", en: "The p right after h1, with the same parent." } },
          { cau: { vi: "border có được kế thừa không?", en: "Is border inherited?" }, dap: { vi: "Không.", en: "No." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "COLOR", hang: [
          { dap: "CYAN", vt: 0, goiY: { vi: "Màu có mã #00FFFF.", en: "The colour #00FFFF." } },
          { dap: "BORDER", vt: 1, goiY: { vi: "Thuộc tính tạo khung viền.", en: "The property for a frame." } },
          { dap: "LIME", vt: 0, goiY: { vi: "Tên màu xanh lục tươi rgb(0, 255, 0).", en: "The name of bright green rgb(0, 255, 0)." } },
          { dap: "YELLOW", vt: 4, goiY: { vi: "Màu hsl(60, 100%, 50%).", en: "The colour hsl(60, 100%, 50%)." } },
          { dap: "RGB", vt: 0, goiY: { vi: "Hệ màu pha từ đỏ, xanh lục, xanh lam.", en: "The system that mixes red, green and blue." } }
        ], loiKet: { vi: "COLOR – thuộc tính màu chữ, cũng là chủ đề của bài.", en: "COLOR – the text colour property and the topic of this lesson." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "RGB: rgb(r, g, b) 0–255 hoặc #rrggbb; HSL: hsl(vùng màu, độ bão hoà %, độ sáng %); tên màu.", en: "RGB: rgb(r, g, b) 0–255 or #rrggbb; HSL: hsl(hue, saturation %, lightness %); colour names." },
          { vi: "color, background-color, border; border không kế thừa.", en: "color, background-color, border; border is not inherited." },
          { vi: "E F con cháu; E > F con trực tiếp; E + F anh em liền sau; E ~ F anh em đứng sau. Mẫu áp dụng cho F.", en: "E F descendant; E > F direct child; E + F next sibling; E ~ F later sibling. The rule styles F." }
        ] },
        { so: [
          { vi: "Lập bảng 17 màu cơ bản CSS2.1 theo R, G, B và mã hexa.", en: "Make a table of the 17 basic CSS2.1 colours with R, G, B and hex." },
          { vi: "Vận dụng: tìm ví dụ cho E1 E2 E3, E1 > E2 > E3, E + F + G, E > F + G.", en: "Application: find examples of E1 E2 E3, E1 > E2 > E3, E + F + G and E > F + G." },
          { vi: "Chuẩn bị Bài 16. Định dạng khung.", en: "Prepare for Lesson 16. Styling boxes." }
        ] }
      ],
      giang: [["div ul li picks list items in a list inside a div.", "div ul li chọn các mục danh sách nằm trong danh sách trong một div."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 16. Định dạng khung.", en: "See you in Lesson 16. Styling boxes." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Do the three rules give the same colour?", "Ba quy tắc có cho cùng một màu không?", "Yes, all are purple (có, đều màu tím)."]]}, "7": {"g": [["Each colour mixes red, green and blue, each from 0 to 255.", "Mỗi màu pha đỏ, lục, lam, mỗi phần từ 0 đến 255."]], "q": [["What colour is rgb(255, 255, 0)?", "rgb(255, 255, 0) là màu gì?", "Yellow (vàng)."]], "t": [["mix", "/mɪks/", "pha trộn"]], "m": "Liên hệ bài ánh sáng Vật lí: trộn ánh sáng đỏ và lục cho vàng."}, "8": {"t": [["hue", "/hjuː/", "sắc độ"], ["saturation", "/ˌsætʃəˈreɪʃn/", "độ bão hoà"], ["lightness", "/ˈlaɪtnəs/", "độ sáng"]], "q": [["Which hue angle is blue?", "Góc sắc độ nào là màu lam?", "240"]]}, "9": {"g": [["The border property sets width, style and colour together.", "Thuộc tính border đặt độ dày, kiểu và màu cùng lúc."]], "t": [["background", "/ˈbækɡraʊnd/", "nền"], ["border", "/ˈbɔːdə/", "đường viền"]]}, "10": {"m": "Cho HS nhập màu áo đồng phục trường dưới dạng rgb để đổi sang hex."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["E space F picks every F inside E; E greater than F picks only direct children.", "E F chọn mọi F nằm trong E; E > F chỉ chọn con trực tiếp."]], "t": [["descendant", "/dɪˈsendənt/", "phần tử hậu duệ"], ["sibling", "/ˈsɪblɪŋ/", "phần tử anh em"]]}, "13": {"m": "Cho HS dự đoán phần tử được chọn trên cây trước khi chạy chương trình."}, "14": {"q": [["Which strong elements are now selected?", "Những phần tử strong nào được chọn?", "Only those that come after an em with the same parent (sau em, cùng cha)."]]}, "15": {"l": [["Style the page step by step and check after each rule.", "Định kiểu trang từng bước, kiểm tra sau mỗi quy tắc."]]}, "16": {"q": [["What is wrong with color: ff0000;?", "color: ff0000; sai ở đâu?", "Missing # before the hex code (thiếu dấu #)."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["How do you write pure red in hex?", "Màu đỏ thuần viết dạng hex thế nào?", "#ff0000"]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
