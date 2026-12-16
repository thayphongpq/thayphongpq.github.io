/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 16. Định dạng khung · Chủ đề 4 · 2 tiết (tiết 2 có thực hành bảng 16 tên màu)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai16.html (theo SGK Tin học 12 KNTT và bài giảng của thầy).
   Chưa đối chiếu với tệp PowerPoint Bài 16 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) và mã AI 12.C2.1 là tôi lấy theo các bài HTML trước;
   slide AI, inline-block và border-radius là phần mở rộng; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải;
   phần thực hành dùng bộ chọn lớp thay cho CSS nội tuyến của SGK (theo trang tóm tắt).
   Hai chương trình Python tự viết, chỉ để minh hoạ: tách cách viết gộp padding/margin (1–4 giá trị) ra bốn phía; tính chỗ một khung chiếm
   (nội dung + vùng đệm + viền + lề, theo cách tính mặc định content-box).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai16/. */
window.BAI_GIANG = {
  ma: "tin12-bai16",
  tieuDe: { vi: "Bài 16. Định dạng khung", en: "Lesson 16. Styling boxes" },
  tomTat: "../tin-hoc/tin12-bai16.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 lí thuyết, tiết 2 thực hành (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Notepad++ (hoặc Visual Studio Code) và trình duyệt có công cụ Inspect (F12); ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A lab with Notepad++ (or Visual Studio Code) and a browser with Inspect (F12); TV (or projector); this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 16 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 16 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi.", en: "Informatics 12 textbook (Applied Informatics), notebook." },
        { vi: "Ôn thẻ bảng (Bài 9) và bảng 17 màu cơ bản (Bài 15).", en: "Revise table tags (Lesson 9) and the 17 basic colours (Lesson 15)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: block, inline, padding, margin, border, class, id là tiếng Anh; mô hình khung dễ minh hoạ bằng hình nên dạy được nhiều bằng tiếng Anh; bảng từ (slide 4), Worksheet 16. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc thuộc tính bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 3: block, inline, padding, margin, border, class and id are English; the box model is easy to show in pictures, so much can be taught in English; word list (slide 4), Worksheet 16. New classes: Level 2 – teach in Vietnamese and read properties in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 16; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "block", am: "/blɒk/", nghia: "khối (phần tử khối)", cau: "A block element starts on a new line." },
        { tu: "inline", am: "/ˈɪnlaɪn/", nghia: "nội tuyến", cau: "strong is an inline element." },
        { tu: "display", am: "/dɪˈspleɪ/", nghia: "hiển thị", cau: "display: none hides the element." },
        { tu: "content", am: "/ˈkɒntent/", nghia: "nội dung", cau: "width sets the width of the content." },
        { tu: "padding", am: "/ˈpædɪŋ/", nghia: "vùng đệm", cau: "Padding is inside the border." },
        { tu: "margin", am: "/ˈmɑːdʒɪn/", nghia: "lề khung", cau: "Margin is outside the border." },
        { tu: "class", am: "/klɑːs/", nghia: "lớp", cau: "Many elements can share one class." },
        { tu: "identifier", am: "/aɪˈdentɪfaɪə/", nghia: "mã định danh", cau: "An id identifies only one element." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả khung", en: "Describing a box" }, mau: ["The paragraph has 10px of padding and a 3px double border.", "Its margin is 20px on every side."] },
          { chucNang: { vi: "So sánh", en: "Comparing" }, mau: ["Padding is inside the border, whereas margin is outside it.", "A class can be shared, but an id belongs to one element."] },
          { chucNang: { vi: "Đọc bộ chọn", en: "Reading a selector" }, mau: ["p.note picks paragraphs in the class note.", "#doan1 picks the element with the id doan1."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc bốn phía (top, right, bottom, left), đọc kết quả hai chương trình và khi đọc bộ chọn.", en: "Ss use English when they read the four sides (top, right, bottom, left) and program results and when they read selectors." }
      },
      c4: {
        content: { vi: "Phần tử khối và nội tuyến, display; mô hình khung (nội dung, padding, border, margin); bộ chọn lớp, mã định danh, thuộc tính.", en: "Block and inline elements, display; the box model (content, padding, border, margin); class, id and attribute selectors." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả khung, so sánh, đọc bộ chọn.", en: "Use the frames in b) to describe boxes, compare and read selectors." },
        cognition: { vi: "Tính chỗ khung chiếm; chọn class hay id cho từng tình huống.", en: "Work out how much room a box takes; choose class or id for each case." },
        culture: { vi: "16 tên màu cơ bản của CSS; trình bày bảng rõ ràng, dễ đọc.", en: "The 16 basic CSS colour names; clear, readable tables." }
      },
      phieu: {
        tomTat: [
          "Block elements start on a new line and fill the width; inline elements sit in the line. display: block | inline | none.",
          "A box, from inside out: content (width, height), padding, border, margin. border-radius rounds the corners.",
          "padding and margin take 1 to 4 values, clockwise from the top: top, right, bottom, left.",
          "Class selector .name or tag.name; id selector #name; attribute selector [attr] or [attr=\"value\"]."
        ],
        viDu: {
          de: "A box has width 200px, padding 10px, border 3px and margin 20px. How much width does it take on the page?",
          buoc: [
            "Step 1 – Add padding on both sides: 200 + 2 x 10 = 220px.",
            "Step 2 – Add the border on both sides: 220 + 2 x 3 = 226px.",
            "Step 3 – Add the margin on both sides: 226 + 2 x 20 = 266px."
          ]
        },
        cau: [
          { loai: "chon", de: "Which declaration hides an element and frees its space?", chon: ["display: block;", "display: inline;", "display: none;", "border: none;"], dung: 2, dap: "C. display: none; hides it and it takes no space." },
          { loai: "ghep", de: "Match each selector with what it picks.", cap: [[".note", "class note"], ["#top", "id top"], ["a[target]", "links with target"], ["p.note", "p in class note"]], dap: "1 – class note; 2 – id top; 3 – links with target; 4 – p in class note." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "width: 200px; works on strong without changing display.", dung: false }, { en: "One element can belong to two classes.", dung: true }, { en: "The same id may be used for many elements.", dung: false }, { en: "margin: 10px 20px; gives 20px on the left and right.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "Write what margin: 10px 20px 30px 40px; means.", dap: "Top 10px, right 20px, bottom 30px, left 40px." },
          { loai: "giaiThich", de: "Explain in English the difference between .test .more and .test.more.", dap: ".test .more picks elements in class more inside an element of class test; .test.more picks elements in both classes." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 16; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Phân biệt phần tử khối, nội tuyến; dùng được display.", en: "Tells block from inline elements; uses display." },
          { vi: "Định dạng được khung bằng width, padding, border, margin.", en: "Styles boxes with width, padding, border and margin." },
          { vi: "Dùng đúng bộ chọn lớp, mã định danh, thuộc tính.", en: "Uses class, id and attribute selectors correctly." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng padding, margin, top, right, bottom, left.", en: "Uses padding, margin, top, right, bottom and left correctly." },
          { vi: "So sánh bằng whereas, but.", en: "Compares with whereas and but." }
        ],
        exit: [
          { vi: "Viết mẫu: mọi div có viền đứt xanh lam 2px, bo góc 10px.", en: "Write a rule: every div has a 2px dashed blue border with 10px rounded corners." },
          { vi: "Tô nền vàng cho lớp chu_y; gán lớp cho một đoạn văn.", en: "Give the class chu_y a yellow background; put a paragraph in it." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: định dạng riêng vài đoạn văn", en: "Warm-up: styling just some paragraphs" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy cần cách phân biệt các thẻ cùng loại.", en: "Know the objectives; meet the key words; see the need to tell same-tag elements apart." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["How can one paragraph look different from the others?", "Làm sao để một đoạn văn trông khác các đoạn còn lại?"]] },
          thucHien: { vi: "Cặp đôi thảo luận; chơi ghép thẻ.", en: "Pairs discuss; they play the matching game.", noi: [["We need a name for that paragraph.", "Cần đặt tên cho đoạn văn đó."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["p styles every paragraph.", "Mẫu p áp dụng cho mọi đoạn văn."]] },
          ketLuan: { vi: "GV dẫn vào khung, class và id.", en: "T leads in to boxes, class and id.", noi: [["Today: boxes, classes and ids.", "Hôm nay: khung, lớp và mã định danh."]] }
        } },
      { ten: { vi: "Phần tử khối, nội tuyến; mô hình khung", en: "Block and inline; the box model" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Phân biệt khối, nội tuyến; dùng display; hiểu và viết thuộc tính khung.", en: "Tell block from inline; use display; understand and write box properties." },
        noiDung: { vi: "Hoạt động 1; display; mô hình khung, Bảng 16.1; chương trình tách padding/margin.", en: "Activity 1; display; the box model and Table 16.1; the padding/margin program." },
        sanPham: { vi: "Nhận xét Hoạt động 1; các mẫu khung tự viết.", en: "Activity 1 comments; self-written box rules." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu Hoạt động 1 (slide 7), giảng display (slide 8), mô hình khung (slide 9), chạy chương trình (slide 10).", en: "T sets Activity 1 (slide 7), explains display (slide 8) and the box model (slide 9) and runs the program (slide 10).", noi: [["Read the values clockwise from the top.", "Đọc các giá trị theo chiều kim đồng hồ, bắt đầu từ trên."]] },
          thucHien: { vi: "HS quan sát vùng nền, viết mẫu khung, đọc kết quả.", en: "Ss look at the background areas, write box rules and read results.", noi: [["The h1 background fills the whole width.", "Nền của h1 trải hết chiều ngang."]] },
          baoCao: { vi: "HS trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Ss present; the class plays true/false (slide 11).", noi: [["Padding has the background colour.", "Vùng đệm có màu nền."]] },
          ketLuan: { vi: "GV chốt bốn lớp của khung.", en: "T sums up the four layers of a box.", noi: [["Content, padding, border, margin.", "Nội dung, vùng đệm, viền, lề."]] }
        } },
      { ten: { vi: "Tính chỗ khung chiếm; bộ chọn đặc biệt; thực hành bảng màu", en: "Box size; special selectors; the colour table" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Tính được chỗ khung chiếm; dùng class, id, bộ chọn thuộc tính; làm bảng 16 màu.", en: "Work out box size; use class, id and attribute selectors; build the 16-colour table." },
        noiDung: { vi: "Ví dụ khung p và strong; chương trình tính khung; class, id, thuộc tính; thực hành; lỗi thường gặp, luyện tập.", en: "The p and strong box example; the box calculator; class, id and attribute selectors; practice; common mistakes and exercises." },
        sanPham: { vi: "Tệp trang bảng 16 tên màu.", en: "The 16-colour table page." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng ví dụ (slide 12), chạy chương trình (slide 13), giảng bộ chọn đặc biệt (slide 14), giao thực hành (slide 15), luyện tập (slide 16).", en: "T explains the example (slide 12), runs the program (slide 13), explains special selectors (slide 14) and sets the practice (slide 15) and exercises (slide 16).", noi: [["A dot for a class, a hash for an id.", "Dấu chấm cho lớp, dấu thăng cho mã định danh."]] },
          thucHien: { vi: "HS tính khung, làm trang bảng màu trên máy.", en: "Ss work out box sizes and build the colour table.", noi: [["Each colour cell has a class with the colour name.", "Mỗi ô màu có lớp trùng tên màu."]] },
          baoCao: { vi: "Vài HS chiếu trang, giải thích mẫu.", en: "Some Ss show their pages and explain their rules.", noi: [["The table is centred with margin auto.", "Bảng nằm giữa nhờ margin auto."]] },
          ketLuan: { vi: "GV chốt class và id.", en: "T sums up class and id.", noi: [["A class is shared; an id is unique.", "Lớp dùng chung; mã định danh là duy nhất."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ INLINE.", en: "A 6-box game; the INLINE crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá INLINE.", en: "Mystery box answers; the keyword INLINE." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; Vận dụng: ba đoạn quan trọng P1, P2, P3; viền bốn phía khác nhau; chuẩn bị Bài 17.", en: "Key points; Application: the important paragraphs P1, P2, P3; different borders on each side; preparing for Lesson 17." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 17 (slide 20).", en: "T comments and asks Ss to prepare Lesson 17 (slide 20).", noi: [["Next lesson: which selector wins?", "Bài sau: bộ chọn nào được ưu tiên?"]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính", en: "Topic 4. Solving problems with the help of computers" },
      tieu: { vi: "Bài 16. Định dạng khung", en: "Lesson 16. Styling boxes" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Every element on a page is a box.", "Chào cả lớp. Mỗi phần tử trên trang là một khung."],
        ["Today we style those boxes and learn class and id.", "Hôm nay ta định dạng các khung đó và học class, id."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Phân biệt phần tử khối và nội tuyến; dùng thuộc tính display.", en: "Tell block from inline elements; use display." },
          { vi: "Hiểu các thông số khung (nội dung, vùng đệm, viền, lề) và định dạng khung bằng CSS.", en: "Understand the parts of a box (content, padding, border, margin) and style boxes with CSS." },
          { vi: "Dùng được bộ chọn lớp, mã định danh, thuộc tính.", en: "Use class, id and attribute selectors." }
        ] }
      ],
      giang: [["By the end, you can style any single element you choose.", "Cuối bài, em định dạng được đúng phần tử mình chọn."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Dùng công cụ Inspect (F12) của trình duyệt để xem khung của từng phần tử.", en: "Use the browser's Inspect tool (F12) to see each element's box." }],
            [{ vi: "AI", en: "AI" }, "12.C2.1", { vi: "Nhờ AI giải thích một bộ chọn phức tạp, rồi tự kiểm tra trên trang.", en: "Ask AI to explain a complex selector, then check it on your page." }]
          ] } }
      ],
      giang: [["Press F12 and hover over an element to see its box.", "Nhấn F12 rồi rê chuột lên phần tử để thấy khung của nó."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["block", "/blɒk/", "khối (phần tử khối)"],
            ["inline", "/ˈɪnlaɪn/", "nội tuyến"],
            ["display", "/dɪˈspleɪ/", "hiển thị"],
            ["content", "/ˈkɒntent/", "nội dung"],
            ["padding", "/ˈpædɪŋ/", "vùng đệm"],
            ["margin", "/ˈmɑːdʒɪn/", "lề khung"],
            ["class", "/klɑːs/", "lớp"],
            ["identifier", "/aɪˈdentɪfaɪə/", "mã định danh"]
          ] } }
      ],
      tu: [["padding", "/ˈpædɪŋ/", "vùng đệm"], ["margin", "/ˈmɑːdʒɪn/", "lề khung"]],
      giang: [["id is short for identifier.", "id là viết tắt của identifier."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Định dạng riêng vài đoạn văn thế nào?", en: "How can we style just some paragraphs?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Trang có nhiều đoạn p. Em muốn một đoạn có viền đỏ, hai đoạn khác nền vàng, còn lại giữ nguyên. Mẫu p {...} áp dụng cho mọi đoạn. Làm sao phân biệt các thẻ p cùng loại?", en: "A page has many p paragraphs. You want one with a red border, two with a yellow background and the rest unchanged. p {...} styles them all. How can we tell same-tag elements apart?" } }],
          [{ hoi: { cau: { vi: "Cách nào đúng?", en: "Which way works?" }, chon: [{ vi: "Đổi thẻ p thành h1", en: "Change p to h1" }, { vi: "Đặt tên bằng class hoặc id rồi viết mẫu riêng", en: "Name them with class or id and write their own rules" }, { vi: "Không có cách nào", en: "There is no way" }], dung: 1, giai: { vi: "class là tên nhóm dùng chung; id là mã riêng của một phần tử; viết mẫu .tên_lớp hoặc #mã.", en: "class is a shared group name; id is one element's own code; write .classname or #id rules." } } }]
        ] }
      ],
      giang: [["Give the special paragraphs a name.", "Hãy đặt tên cho các đoạn đặc biệt."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["block", "khối"],
          ["inline", "nội tuyến"],
          ["padding", "vùng đệm"],
          ["margin", "lề khung"],
          ["border", "khung viền"],
          ["class", "lớp"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Hoạt động 1", en: "Period 1 · 1. Activity 1" },
      tieu: { vi: "Phần tử khối và phần tử nội tuyến", en: "Block and inline elements" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Hoạt động 1.** Tô nền cho h1, p và strong trong p. Vùng được tô khác nhau thế nào?", en: "**Activity 1.** Give h1, p and the strong inside p a background. How are the coloured areas different?" } },
          { hinh: "tin12-bai16/tin12-h16-1.svg", alt: "Phần tử khối và phần tử nội tuyến", chu: { vi: "Hình 16.1. Phần tử khối và phần tử nội tuyến", en: "Figure 16.1. Block and inline elements" } }],
          [{ bang: {
            dau: ["—", { vi: "Khối (block)", en: "Block" }, { vi: "Nội tuyến (inline)", en: "Inline" }],
            hang: [
              [{ vi: "Đặc điểm", en: "Features" }, { vi: "Bắt đầu dòng mới, rộng hết khung chứa, đặt được width, height", en: "Starts a new line, fills the width, takes width and height" }, { vi: "Nằm trong dòng chữ, rộng vừa nội dung", en: "Sits in the line, as wide as its content" }],
              [{ vi: "Ví dụ", en: "Examples" }, "h1–h6, p, div, table, ul, li, form", "span, a, img, strong, em, br, input"]
            ] } }]
        ] }
      ],
      giang: [["The h1 background fills the line; the strong background hugs the words.", "Nền h1 trải hết dòng; nền strong ôm sát chữ."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1. Thuộc tính display", en: "Period 1 · 1. The display property" },
      tieu: { vi: "Đổi loại phần tử hoặc ẩn phần tử", en: "Changing the element type or hiding it" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**display: block;** hiển thị như phần tử khối.", en: "**display: block;** shows it as a block." },
            { vi: "**display: inline;** hiển thị như phần tử nội tuyến.", en: "**display: inline;** shows it inline." },
            { vi: "**display: none;** ẩn, không chiếm chỗ trên trang.", en: "**display: none;** hides it; it takes no space." }
          ] },
          { ma: "li {display: inline;}   /* mục danh sách trên một dòng */\na {display: block;}     /* mỗi liên kết một dòng */\n.an {display: none;}    /* ẩn lớp an */" },
          { p: { vi: "Mở rộng: display: inline-block; nằm trong dòng nhưng nhận width, height.", en: "Extension: display: inline-block; sits in the line but takes width and height." } }],
          [{ hoi: { cau: { vi: "Chiều rộng phần tử nội tuyến phụ thuộc vào gì?", en: "What sets the width of an inline element?" }, chon: [{ vi: "Cửa sổ trình duyệt", en: "The browser window" }, { vi: "Nội dung, vùng đệm, viền của nó", en: "Its content, padding and border" }], dung: 1, giai: { vi: "Độ dài chữ, phông, cỡ chữ, vùng đệm, viền; không phụ thuộc cửa sổ.", en: "Text length, font, size, padding and border; not the window." } } },
          { p: { vi: "“Chiều rộng phần tử khối chỉ phụ thuộc cửa sổ trình duyệt”: **Sai**, còn phụ thuộc width, khung chứa và thông số khung.", en: "“A block's width depends only on the window”: **False**; width, the container and the box values matter too." } }]
        ] }
      ],
      giang: [["display: none removes it from the page, but it stays in the HTML.", "display: none bỏ nó khỏi trang, nhưng nó vẫn có trong HTML."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Mô hình khung", en: "Period 1 · 2. The box model" },
      tieu: { vi: "Nội dung, vùng đệm, khung viền, lề khung", en: "Content, padding, border, margin" },
      khoi: [
        { cot: [
          [{ hinh: "tin12-bai16/tin12-h16-2.svg", alt: "Các thông số chính của khung", chu: { vi: "Hình 16.2. Các thông số chính của khung", en: "Figure 16.2. The main parts of a box" } },
          { p: { vi: "padding có màu nền của phần tử; margin luôn trong suốt.", en: "Padding has the element's background; margin is always transparent." } }],
          [{ bang: {
            dau: [{ vi: "Thuộc tính", en: "Property" }, { vi: "Ý nghĩa", en: "Meaning" }, { vi: "Ví dụ", en: "Example" }],
            hang: [
              ["width, height", { vi: "Kích thước vùng nội dung", en: "Size of the content" }, "width: 80%;"],
              ["padding", { vi: "Vùng đệm (trong viền)", en: "Space inside the border" }, "padding: 10px;"],
              ["border", { vi: "Độ dày, nét, màu", en: "Width, style, colour" }, "border: 2px solid blue;"],
              ["border-style", "solid, dashed, dotted, double, none", "border-style: dashed;"],
              ["margin", { vi: "Lề (ngoài viền); auto căn giữa", en: "Space outside; auto centres" }, "margin: 20px auto;"],
              ["border-radius", { vi: "Bo tròn góc", en: "Rounded corners" }, "border-radius: 10px;"]
            ] } },
          { p: { vi: "padding, margin ghi 1–4 giá trị, theo chiều kim đồng hồ: trên, phải, dưới, trái.", en: "padding and margin take 1–4 values, clockwise: top, right, bottom, left." } }]
        ] }
      ],
      giang: [["From inside out: content, padding, border, margin.", "Từ trong ra ngoài: nội dung, vùng đệm, viền, lề."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Tách padding/margin ra bốn phía (Python)", en: "Expanding padding/margin to four sides (Python)" },
      khoi: [
        { p: { vi: "Gõ giá trị của padding hoặc margin (1 đến 4 phần, cách nhau dấu cách). Chương trình cho biết trên, phải, dưới, trái.", en: "Type a padding or margin value (1 to 4 parts separated by spaces). The program shows top, right, bottom and left." } },
        { py: "# Expand a padding or margin shorthand into four sides\nv = input(\"padding/margin value (1 to 4 parts): \").split()\nn = len(v)\nif n == 1:\n    t = r = b = l = v[0]\nelif n == 2:\n    t = b = v[0]\n    r = l = v[1]\nelif n == 3:\n    t, r, b = v\n    l = r\nelif n == 4:\n    t, r, b, l = v\nelse:\n    print(\"Error: write 1 to 4 values.\")\nif 1 <= n <= 4:\n    print(n, \"value(s): read clockwise from the top\")\n    print(\"  top    :\", t)\n    print(\"  right  :\", r)\n    print(\"  bottom :\", b)\n    print(\"  left   :\", l)\n    if \"auto\" in (l, r) and l == r:\n        print(\"Left and right are auto: a block with a width is centred.\")", vao: "10px 20px 30px 40px" },
        { p: { vi: "Thử: `10px`; `10px 20px`; `5px 10px 15px`; `20px auto`.", en: "Try: `10px`; `10px 20px`; `5px 10px 15px`; `20px auto`." } }
      ],
      giang: [["With three values, the left copies the right.", "Ba giá trị thì bên trái lấy bằng bên phải."]],
      lenh: [["Predict the four sides before you run it.", "Dự đoán bốn phía trước khi chạy."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "strong là phần tử khối.", en: "strong is a block element.", dung: false, giai: { vi: "strong là phần tử nội tuyến.", en: "strong is inline." } },
          { vi: "Lề khung (margin) luôn trong suốt.", en: "Margin is always transparent.", dung: true },
          { vi: "border: 2px red; vẫn hiện viền.", en: "border: 2px red; still shows a border.", dung: false, giai: { vi: "Thiếu loại nét (solid…), viền không hiện.", en: "No style (solid…), so no border shows." } },
          { vi: "display: none; làm phần tử không chiếm chỗ.", en: "display: none; frees the element's space.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Ví dụ định dạng khung", en: "Period 2 · 2. A box example" },
      tieu: { vi: "Khung cho đoạn văn và cụm từ in đậm", en: "Boxes for a paragraph and bold words" },
      khoi: [
        { cot: [
          [{ ma: "p {\n  width: 60%;\n  padding: 10px 20px;\n  border: 3px double teal;\n  margin: 20px auto;\n  border-radius: 8px;\n  background-color: #FFF4E5;\n}\nstrong {\n  padding: 2px 4px;\n  border: 1px solid red;\n  background-color: yellow;\n  width: 200px;  /* không có tác dụng */\n}" }],
          [{ p: { vi: "Đoạn văn rộng 60%, nằm giữa trang, cách xung quanh 20px, viền đôi bo góc. strong có viền đỏ sát chữ; width bị bỏ qua vì strong là nội tuyến.", en: "The paragraph is 60% wide, centred, 20px from its neighbours, with a rounded double border. strong has a red border round the words; its width is ignored because strong is inline." } },
          { hoi: { cau: { vi: "Khoảng cách từ chữ đến đường viền gọi là gì?", en: "What is the space between the text and the border called?" }, chon: [{ vi: "margin", en: "margin" }, { vi: "padding", en: "padding" }, { vi: "border", en: "border" }], dung: 1, giai: { vi: "padding nằm trong viền, có màu nền; margin nằm ngoài viền, trong suốt.", en: "Padding is inside the border and coloured; margin is outside and transparent." } } }]
        ] }
      ],
      giang: [["Inline elements ignore width and height.", "Phần tử nội tuyến bỏ qua width và height."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Khung chiếm bao nhiêu chỗ? (Python)", en: "How much room does a box take? (Python)" },
      khoi: [
        { p: { vi: "Gõ width, padding, border, margin (px). Chương trình cộng dần từng lớp hai bên (cách tính mặc định content-box) và cho biết số khung inline-block xếp vừa một hàng 800px.", en: "Type width, padding, border and margin (px). The program adds each layer on both sides (the default content-box model) and says how many inline-block boxes fit in an 800px row." } },
        { py: "# How much room does a box take? (content-box model, all in px)\nw, p, b, m = [float(x) for x in input(\"width, padding, border, margin (px): \").split(\",\")]\ninner = w + 2 * p\nframe = inner + 2 * b\ntotal = frame + 2 * m\nprint(\"Content            : %g px\" % w)\nprint(\"+ padding x 2      : %g px  (has the background colour)\" % inner)\nprint(\"+ border x 2       : %g px  (the visible box)\" % frame)\nprint(\"+ margin x 2       : %g px  (room taken on the page)\" % total)\nprint(\"Margin is transparent; padding shows the background.\")\nprint(\"inline-block boxes like this in an 800 px row:\", int(800 // total))", vao: "200, 10, 3, 20" },
        { p: { vi: "Thử: `180, 20, 5, 10`; `240, 0, 1, 0`.", en: "Try: `180, 20, 5, 10`; `240, 0, 1, 0`." } }
      ],
      giang: [["A 200px box can take 266px on the page.", "Khung rộng 200px có thể chiếm 266px trên trang."]],
      lenh: [["Find values so that four boxes fit in one row.", "Tìm số liệu để bốn khung vừa một hàng."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Bộ chọn đặc biệt", en: "Period 2 · 3. Special selectors" },
      tieu: { vi: "Bộ chọn lớp, mã định danh, thuộc tính", en: "Class, id and attribute selectors" },
      khoi: [
        { cot: [
          [{ ma: "<style>\n  .test1 {color: blue;}\n  p.test2 {font-size: 20px;}\n  #doan1 {color: green;}\n  a[target] {color: red;}\n  input[type=\"text\"] {border: 1px solid gray;}\n</style>\n<h1 class=\"test1\">Xanh</h1>\n<p class=\"test1 test2\">Hai lớp</p>\n<h2 class=\"test2\">Không nhận p.test2</h2>\n<p id=\"doan1\">Đoạn riêng</p>" }],
          [{ ds: [
            { vi: "**class:** nhóm phần tử, có thể khác thẻ; một phần tử thuộc nhiều lớp (cách nhau dấu cách). CSS: .lớp hoặc thẻ.lớp.", en: "**class:** a group, even of different tags; an element can be in several classes (space-separated). CSS: .class or tag.class." },
            { vi: "**id:** duy nhất một phần tử. CSS: #mã hoặc thẻ#mã.", en: "**id:** exactly one element. CSS: #id or tag#id." },
            { vi: "**Thuộc tính:** [thuộc_tính] hoặc [thuộc_tính=\"giá_trị\"].", en: "**Attribute:** [attr] or [attr=\"value\"]." },
            { vi: "Tên phân biệt hoa thường, không bắt đầu bằng số, không dấu cách; dấu . và # chỉ viết trong CSS.", en: "Names are case-sensitive, never start with a digit, have no spaces; . and # are written only in CSS." }
          ] }]
        ] }
      ],
      giang: [["A class is shared; an id is unique.", "Lớp dùng chung; mã định danh là duy nhất."]],
      hoiGV: [["What does div#bat_dau > p mean?", "div#bat_dau > p nghĩa là gì?", "Các p là con trực tiếp của div có id bat_dau."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 4. Thực hành", en: "Period 2 · 4. Practice on the computer" },
      tieu: { vi: "Trang bảng 16 tên màu cơ bản", en: "A table of the 16 basic colour names" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Bảng gồm caption và 4 cột: Tên màu, #hex, rgb(r,g,b), Thể hiện.", en: "A table with a caption and 4 columns: name, #hex, rgb(r,g,b), sample." },
            { vi: "Ô Thể hiện gán lớp trùng tên màu.", en: "Each sample cell gets a class named after its colour." },
            { vi: "Bảng viền xanh lá 4px, nằm giữa; caption đỏ, đậm, 150%.", en: "Table: 4px green border, centred; caption red, bold, 150%." },
            { vi: "th nền vàng, viền xanh lam; td viền xanh lam, rộng 25%.", en: "th yellow with a blue border; td with a blue border, 25% wide." }
          ] },
          { ma: "table {border: 4px solid green; margin: 10px auto; width: 80%;}\ncaption {color: red; font-size: 150%; font-weight: bold;}\nth {border: 1px solid blue; background-color: yellow;}\ntd {border: 1px solid blue; width: 25%; padding: 5px;}\n.black {background-color: black;}\n.silver {background-color: silver;}\n/* ... thêm 14 lớp màu còn lại ... */" }],
          [{ hinh: "tin12-bai16/tin12-h16-3.svg", alt: "Kết quả trang bảng 16 tên màu", chu: { vi: "Hình 16.3. Kết quả trang bảng 16 tên màu (mô phỏng)", en: "Figure 16.3. The 16-colour table page (simulated)" } },
          { p: { vi: "SGK tô màu ô bằng CSS nội tuyến; ở đây dùng class để mã gọn. Muốn ô cao hơn thêm height: 24px; cho td.", en: "The textbook colours the cells inline; here we use classes for shorter code. Add height: 24px; to td for taller cells." } }]
        ] }
      ],
      giang: [["One class per colour keeps the HTML short.", "Mỗi màu một lớp giúp mã HTML gọn."]],
      lenh: [["Build the table and check all sixteen colours.", "Làm bảng và kiểm tra đủ mười sáu màu."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Lỗi thường gặp – Luyện tập", en: "Period 2 · Common mistakes and practice" },
      tieu: { vi: "Lỗi thường gặp và luyện tập", en: "Common mistakes and practice" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "class=\".test\" trong HTML: phải viết class=\"test\".", en: "class=\".test\" in HTML: write class=\"test\"." },
            { vi: "Hai thuộc tính class trong một thẻ: viết class=\"test1 test2\".", en: "Two class attributes in one tag: write class=\"test1 test2\"." },
            { vi: "Một id cho nhiều phần tử: dùng class.", en: "One id on many elements: use a class." },
            { vi: "width cho span, strong, a mà không đổi display.", en: "width on span, strong or a without changing display." },
            { vi: "Nhầm padding với margin; border thiếu loại nét.", en: "Mixing up padding and margin; a border with no style." }
          ] }],
          [{ p: { vi: "**Luyện tập.** Giải thích .test .test_more {background-color: red;}.", en: "**Practice.** Explain .test .test_more {background-color: red;}." } },
          { p: { vi: "Tô nền đỏ cho phần tử lớp test_more là con cháu của phần tử lớp test. Còn .test.test_more (viết liền) chọn phần tử thuộc cả hai lớp.", en: "It colours red any element of class test_more inside an element of class test. .test.test_more (no space) picks elements in both classes." } }]
        ] }
      ],
      giang: [["One space changes the meaning completely.", "Một dấu cách làm nghĩa thay đổi hoàn toàn."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể ba phần tử nội tuyến.", en: "Name three inline elements." }, dap: { vi: "span, a, strong (hoặc em, img, input).", en: "span, a, strong (or em, img, input)." } },
          { cau: { vi: "margin: 10px 20px 30px 40px nghĩa là gì?", en: "What does margin: 10px 20px 30px 40px mean?" }, dap: { vi: "Trên 10, phải 20, dưới 30, trái 40 (px).", en: "Top 10, right 20, bottom 30, left 40 (px)." } },
          { cau: { vi: "Kí hiệu nào đứng trước tên lớp trong CSS?", en: "Which sign comes before a class name in CSS?" }, chon: [{ vi: "#", en: "#" }, { vi: ".", en: "." }, { vi: "@", en: "@" }], dung: 1, dap: { vi: "Dấu chấm.", en: "A dot." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Viết mẫu viền đỏ cho ô nhập văn bản.", en: "Write a rule for a red border on text inputs." }, dap: { vi: "input[type=\"text\"] {border: 1px solid red;}", en: "input[type=\"text\"] {border: 1px solid red;}" } },
          { cau: { vi: "h2#tieu_de nghĩa là gì?", en: "What does h2#tieu_de mean?" }, dap: { vi: "Phần tử h2 có id là tieu_de.", en: "The h2 with the id tieu_de." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "INLINE", hang: [
          { dap: "ID", vt: 0, goiY: { vi: "Thuộc tính đặt mã định danh duy nhất.", en: "The attribute for a unique identifier." } },
          { dap: "NONE", vt: 0, goiY: { vi: "Giá trị display để ẩn phần tử.", en: "The display value that hides an element." } },
          { dap: "CLASS", vt: 1, goiY: { vi: "Thuộc tính đặt tên nhóm dùng chung.", en: "The attribute for a shared group name." } },
          { dap: "WIDTH", vt: 1, goiY: { vi: "Chiều rộng vùng nội dung.", en: "The width of the content." } },
          { dap: "CONTENT", vt: 2, goiY: { vi: "Phần trong cùng của khung.", en: "The innermost part of a box." } },
          { dap: "HEIGHT", vt: 1, goiY: { vi: "Chiều cao vùng nội dung.", en: "The height of the content." } }
        ], loiKet: { vi: "INLINE – loại phần tử nằm ngay trong dòng chữ.", en: "INLINE – the kind of element that sits in the line of text." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Khối: dòng mới, rộng hết khung chứa; nội tuyến: trong dòng, vừa nội dung. display: block | inline | none.", en: "Block: new line, full width; inline: in the line, as wide as its content. display: block | inline | none." },
          { vi: "Khung: nội dung → padding → border → margin; border-radius bo góc.", en: "Box: content → padding → border → margin; border-radius rounds corners." },
          { vi: ".lớp, thẻ.lớp; #mã; [thuộc_tính]. id duy nhất, class dùng chung.", en: ".class, tag.class; #id; [attr]. id is unique, class is shared." }
        ] },
        { so: [
          { vi: "Vận dụng: P1 định dạng riêng (id), P2 và P3 chung một kiểu (class), các đoạn khác như nhau.", en: "Application: P1 styled on its own (id), P2 and P3 share a style (class), the rest the same." },
          { vi: "Tìm hiểu border-top, border-right, border-bottom, border-left.", en: "Look up border-top, border-right, border-bottom and border-left." },
          { vi: "Chuẩn bị Bài 17. Các mức ưu tiên của bộ chọn.", en: "Prepare for Lesson 17. Selector priorities." }
        ] }
      ],
      giang: [["Rules for id and class beat a plain p rule; more in Lesson 17.", "Mẫu id và class mạnh hơn mẫu p; học kĩ ở Bài 17."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 17. Các mức ưu tiên của bộ chọn.", en: "See you in Lesson 17. Selector priorities." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["How can we style only one paragraph and not the others?", "Làm sao định kiểu chỉ một đoạn mà không ảnh hưởng đoạn khác?", "Use a class or an id (dùng class hoặc id)."]]}, "7": {"g": [["A block element starts on a new line and takes the full width; an inline element stays in the line.", "Phần tử khối bắt đầu dòng mới và chiếm hết chiều rộng; phần tử nội tuyến nằm trong dòng."]], "t": [["block", "/blɒk/", "khối"], ["inline", "/ˈɪnlaɪn/", "nội tuyến"]]}, "8": {"t": [["display", "/dɪˈspleɪ/", "hiển thị"], ["hide", "/haɪd/", "ẩn"]], "q": [["What does display: none do?", "display: none làm gì?", "It hides the element (ẩn phần tử)."]]}, "9": {"g": [["Padding is inside the border; margin is outside the border.", "Padding ở trong viền; margin ở ngoài viền."]], "t": [["padding", "/ˈpædɪŋ/", "vùng đệm"], ["margin", "/ˈmɑːdʒɪn/", "lề"]], "m": "Ví dụ: bức tranh (nội dung), khoảng trắng quanh tranh (padding), khung (border), khoảng cách đến tranh khác (margin)."}, "10": {"q": [["What does padding: 10px 20px mean?", "padding: 10px 20px nghĩa là gì?", "10px top and bottom, 20px left and right (trên dưới 10, trái phải 20)."]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"m": "Cho HS đổi từng giá trị padding, margin và quan sát thay đổi trên trình duyệt."}, "13": {"q": [["A box is 200px wide with 10px padding and 2px border. How wide is it in total?", "Hộp rộng 200px, padding 10px, viền 2px. Tổng chiều rộng?", "200 + 2×10 + 2×2 = 224px"]]}, "14": {"g": [["A class starts with a dot and can be used many times; an id starts with a hash and is used once.", "class bắt đầu bằng dấu chấm, dùng nhiều lần; id bắt đầu bằng #, dùng một lần."]], "t": [["class", "/klɑːs/", "lớp"], ["attribute selector", "/ˈætrɪbjuːt sɪˈlektə/", "bộ chọn thuộc tính"]]}, "15": {"l": [["Fill in all 16 colours and check them in the browser.", "Điền đủ 16 màu và kiểm tra trên trình duyệt."]]}, "16": {"q": [["Why doesn't class=\".test\" work?", "Vì sao class=\".test\" không có tác dụng?", "Do not write the dot in HTML: class=\"test\"."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What is the difference between padding and margin?", "Padding và margin khác nhau thế nào?", "Padding is inside the border; margin is outside."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
