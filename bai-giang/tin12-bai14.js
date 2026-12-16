/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 14. Định dạng văn bản bằng CSS · Chủ đề 4 · 2 tiết (tiết 2 có thực hành trang Lịch sử CSS)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai14.html (theo SGK Tin học 12 KNTT và bài giảng của thầy).
   Chưa đối chiếu với tệp PowerPoint Bài 14 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) và mã AI 12.C2.1 là tôi lấy theo các bài HTML trước;
   slide AI là phần mở rộng; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải; cỡ px của từ khoá large, small... là giá trị thường gặp ở trình duyệt.
   Hai chương trình Python tự viết, chỉ để minh hoạ: đổi cỡ chữ CSS (em, %, pt, từ khoá) ra px; tìm màu cuối cùng của h1 khi có nhiều mẫu
   (kế thừa từ body, mẫu *, thứ tự viết, !important).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai14/. */
window.BAI_GIANG = {
  ma: "tin12-bai14",
  tieuDe: { vi: "Bài 14. Định dạng văn bản bằng CSS", en: "Lesson 14. Styling text with CSS" },
  tomTat: "../tin-hoc/tin12-bai14.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 lí thuyết, tiết 2 thực hành (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Notepad++ (hoặc Visual Studio Code) và trình duyệt; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A lab with Notepad++ (or Visual Studio Code) and a browser; TV (or projector); this bilingual slideshow." },
        { vi: "Tệp mẫu lich-su-css.html; phiếu từ vựng và Worksheet 14 (Phụ lục 2, 3).", en: "The sample file lich-su-css.html; the vocabulary handout and Worksheet 14 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi; tệp trang Lịch sử CSS của Bài 13.", en: "Informatics 12 textbook (Applied Informatics), notebook; the History of CSS page from Lesson 13." },
        { vi: "Ôn cấu trúc mẫu định dạng và ba cách thiết lập CSS.", en: "Revise the structure of a rule and the three ways to add CSS." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: tên thuộc tính CSS là từ tiếng Anh thật (font, size, weight, italic, indent, align), học sinh vừa học CSS vừa học từ; bảng từ (slide 4), Worksheet 14. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc thuộc tính bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 3: CSS property names are real English words (font, size, weight, italic, indent, align), so Ss learn CSS and English together; word list (slide 4), Worksheet 14. New classes: Level 2 – teach in Vietnamese and read properties in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 14; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "font family", am: "/fɒnt ˈfæməli/", nghia: "họ phông chữ", cau: "Arial belongs to the sans-serif font family." },
        { tu: "serif", am: "/ˈserɪf/", nghia: "chân chữ (phông có chân)", cau: "Times New Roman is a serif font." },
        { tu: "weight", am: "/weɪt/", nghia: "độ đậm", cau: "bold is a font weight of 700." },
        { tu: "italic", am: "/ɪˈtælɪk/", nghia: "chữ nghiêng", cau: "Use italic for book titles." },
        { tu: "indent", am: "/ɪnˈdent/", nghia: "thụt lề", cau: "Indent the first line by 2em." },
        { tu: "align", am: "/əˈlaɪn/", nghia: "căn lề", cau: "Align the heading to the centre." },
        { tu: "inherit", am: "/ɪnˈherɪt/", nghia: "kế thừa", cau: "A paragraph inherits the font of body." },
        { tu: "priority", am: "/praɪˈɒrəti/", nghia: "mức ưu tiên", cau: "!important gives a declaration top priority." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả định dạng", en: "Describing a format" }, mau: ["The heading is bold, red and centred.", "The paragraph has a 2em first-line indent."] },
          { chucNang: { vi: "Giải thích kế thừa", en: "Explaining inheritance" }, mau: ["The paragraph is navy because it inherits the colour of body.", "The rule for p overrides the colour from body."] },
          { chucNang: { vi: "Nói rõ mẫu thắng", en: "Saying which rule wins" }, mau: ["Rule 4 wins because it has !important.", "The last rule wins when the selectors are the same."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc thuộc tính, đọc kết quả hai chương trình và khi giải thích vì sao một mẫu được áp dụng.", en: "Ss use English when they read properties and program results and when they explain why a rule applies." }
      },
      c4: {
        content: { vi: "Định dạng phông (font-family, font-size, font-style, font-weight), màu chữ (color), dòng văn bản (line-height, text-indent, text-align, text-decoration); tính kế thừa; thứ tự áp dụng; * và !important.", en: "Fonts (font-family, font-size, font-style, font-weight), text colour (color), lines of text (line-height, text-indent, text-align, text-decoration); inheritance; the order of rules; * and !important." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả định dạng, giải thích kế thừa, nói rõ mẫu nào được áp dụng.", en: "Use the frames in b) to describe formats, explain inheritance and say which rule applies." },
        cognition: { vi: "Tính cỡ chữ theo đơn vị tương đối; suy luận mẫu thắng khi nhiều mẫu cùng đặt một thuộc tính.", en: "Work out relative font sizes; reason about which rule wins when several set the same property." },
        culture: { vi: "Cách trình bày một bài báo điện tử; lịch sử CSS và W3C.", en: "How an online newspaper is laid out; the history of CSS and the W3C." }
      },
      phieu: {
        tomTat: [
          "Fonts: font-family (end with serif, sans-serif or monospace), font-size (px, pt, em, %, keywords), font-style (italic), font-weight (bold, 100–900).",
          "Text colour: color. Lines: line-height, text-indent, text-align, text-decoration.",
          "Inheritance: child elements take the text style of their parent unless they have their own rule.",
          "Same selector, same property: the last rule wins. * has the lowest priority, !important the highest."
        ],
        viDu: {
          de: "Body text is 16px. What size is a paragraph with font-size: 1.5em, and a heading with font-size: 200%?",
          buoc: [
            "Step 1 – em and % are relative to the parent size, here 16px.",
            "Step 2 – 1.5em = 1.5 x 16 = 24px.",
            "Step 3 – 200% = 2 x 16 = 32px."
          ]
        },
        cau: [
          { loai: "chon", de: "Which declaration removes the underline from links?", chon: ["text-align: none;", "text-decoration: none;", "font-style: none;", "text-indent: 0;"], dung: 1, dap: "B. text-decoration: none; removes the underline." },
          { loai: "ghep", de: "Match each font with its generic family.", cap: [["Times New Roman", "serif"], ["Arial", "sans-serif"], ["Consolas", "monospace"], ["Algerian", "fantasy"]], dap: "1 – serif; 2 – sans-serif; 3 – monospace; 4 – fantasy." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "font-size: 16 px; works in every browser.", dung: false }, { en: "line-height: 1.5; is allowed without a unit.", dung: true }, { en: "A paragraph inherits the colour of body unless p has its own colour.", dung: true }, { en: "A * rule beats a rule written for h1.", dung: false }], dap: "F – T – T – F." },
          { loai: "tinh", de: "The parent text is 20px. Find 1.5em, 200% and 12pt in px.", dap: "30px; 40px; 16px (12 x 96 / 72)." },
          { loai: "giaiThich", de: "Rules: h1 {text-align: center !important;} then h1 {text-align: right;}. Explain in English how h1 is aligned.", dap: "h1 is centred, because !important has the highest priority even though the right rule comes later." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 14; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Dùng đúng các thuộc tính phông chữ và màu chữ.", en: "Uses font and colour properties correctly." },
          { vi: "Dùng đúng các thuộc tính dòng văn bản.", en: "Uses the line properties correctly." },
          { vi: "Giải thích được kế thừa, thứ tự áp dụng, * và !important.", en: "Explains inheritance, the order of rules, * and !important." }
        ],
        ngonNgu: [
          { vi: "Đọc đúng tên thuộc tính tiếng Anh.", en: "Reads English property names correctly." },
          { vi: "Giải thích bằng because, unless.", en: "Explains with because and unless." }
        ],
        exit: [
          { vi: "Viết mẫu cho đoạn văn: phông Arial, cỡ 18px, căn đều hai bên.", en: "Write a rule for paragraphs: Arial, 18px, justified." },
          { vi: "Chữ cha 16px, 1.5em bằng bao nhiêu px?", en: "Parent text is 16px. How many px is 1.5em?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: một trang báo được trình bày thế nào?", en: "Warm-up: how is a news page laid out?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nhận ra các nhóm thuộc tính định dạng văn bản.", en: "Know the objectives; meet the key words; spot the groups of text properties." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["How are the headline and the paragraphs different?", "Tiêu đề và đoạn văn khác nhau thế nào?"]] },
          thucHien: { vi: "Cặp đôi quan sát, thảo luận; chơi ghép thẻ.", en: "Pairs look and discuss; they play the matching game.", noi: [["The headline is bigger and bold.", "Tiêu đề to hơn và đậm."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["The paragraph is justified.", "Đoạn văn căn đều hai bên."]] },
          ketLuan: { vi: "GV dẫn vào ba nhóm thuộc tính.", en: "T leads in to the three groups of properties.", noi: [["Fonts, colour and lines of text.", "Phông chữ, màu chữ và dòng văn bản."]] }
        } },
      { ten: { vi: "Định dạng phông, màu và dòng văn bản", en: "Fonts, colour and lines of text" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Dùng được các thuộc tính phông, màu, dòng; tính được cỡ chữ tương đối.", en: "Use font, colour and line properties; work out relative sizes." },
        noiDung: { vi: "font-family, font-size, font-style, font-weight; color; line-height, text-indent, text-align, text-decoration; chương trình đổi cỡ chữ.", en: "font-family, font-size, font-style, font-weight; color; line-height, text-indent, text-align, text-decoration; the size converter." },
        sanPham: { vi: "Các mẫu định dạng tự viết; kết quả đổi cỡ chữ.", en: "Self-written rules; size conversion results." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng phông (slide 7), cỡ, kiểu, độ đậm (slide 8), màu và dòng (slide 9), chạy chương trình (slide 10).", en: "T explains font families (slide 7), size, style and weight (slide 8), colour and lines (slide 9) and runs the program (slide 10).", noi: [["1.5em means one and a half times the parent size.", "1.5em là gấp rưỡi cỡ chữ của phần tử cha."]] },
          thucHien: { vi: "HS viết mẫu định dạng, tính cỡ chữ, sửa lỗi đơn vị.", en: "Ss write rules, work out sizes and fix unit errors.", noi: [["16 px with a space is wrong.", "16 px có dấu cách là sai."]] },
          baoCao: { vi: "HS trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Ss present; the class plays true/false (slide 11).", noi: [["text-decoration: none removes the underline.", "text-decoration: none bỏ gạch chân."]] },
          ketLuan: { vi: "GV chốt ba nhóm thuộc tính.", en: "T sums up the three groups.", noi: [["End the font list with a generic family.", "Cuối danh sách phông ghi họ phông chung."]] }
        } },
      { ten: { vi: "Kế thừa, thứ tự áp dụng; thực hành trang Lịch sử CSS", en: "Inheritance and order; the History of CSS page" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Giải thích kế thừa, thứ tự, * và !important; định dạng một trang theo yêu cầu.", en: "Explain inheritance, order, * and !important; style a page to a brief." },
        noiDung: { vi: "Tính kế thừa; mẫu viết sau; chương trình tìm màu h1; * và !important; Nhiệm vụ 1, 2; lỗi thường gặp, luyện tập.", en: "Inheritance; the last rule; the h1 colour program; * and !important; Tasks 1 and 2; common mistakes and practice." },
        sanPham: { vi: "Tệp lich-su-css.html đã định dạng theo Nhiệm vụ 1, 2.", en: "lich-su-css.html styled for Tasks 1 and 2." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng kế thừa, thứ tự (slide 12), chạy chương trình (slide 13), giảng * và !important (slide 14), giao Nhiệm vụ 1, 2 (slide 15), luyện tập (slide 16).", en: "T explains inheritance and order (slide 12), runs the program (slide 13), explains * and !important (slide 14) and sets Tasks 1 and 2 (slide 15) and practice (slide 16).", noi: [["Child elements inherit the text style of their parent.", "Phần tử con kế thừa định dạng chữ của phần tử cha."]] },
          thucHien: { vi: "HS dự đoán mẫu thắng, làm Nhiệm vụ 1, 2 trên máy.", en: "Ss predict the winning rule and do Tasks 1 and 2 on the computer.", noi: [["Save and press F5 to reload.", "Lưu rồi nhấn F5 để tải lại."]] },
          baoCao: { vi: "Vài HS chiếu trang, giải thích mẫu.", en: "Some Ss show their pages and explain their rules.", noi: [["The headings are blue and centred.", "Các tiêu đề màu xanh dương, căn giữa."]] },
          ketLuan: { vi: "GV chốt thứ tự ưu tiên.", en: "T sums up the priorities.", noi: [["!important is highest, * is lowest.", "!important cao nhất, * thấp nhất."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ FONT.", en: "A 6-box game; the FONT crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá FONT.", en: "Mystery box answers; the keyword FONT." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; Vận dụng: kieu1.css và kieu2.css; chuẩn bị Bài 15.", en: "Key points; Application: kieu1.css and kieu2.css; preparing for Lesson 15." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 15 (slide 20).", en: "T comments and asks Ss to prepare Lesson 15 (slide 20).", noi: [["Next lesson we add colour to text and backgrounds.", "Bài sau ta tạo màu cho chữ và nền."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính", en: "Topic 4. Solving problems with the help of computers" },
      tieu: { vi: "Bài 14. Định dạng văn bản bằng CSS", en: "Lesson 14. Styling text with CSS" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Last lesson we met CSS.", "Chào cả lớp. Bài trước ta đã làm quen CSS."],
        ["Today we use CSS to style text: fonts, colours and lines.", "Hôm nay ta dùng CSS định dạng văn bản: phông, màu và dòng."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Định dạng phông chữ: họ phông, cỡ chữ, kiểu chữ, độ đậm.", en: "Style fonts: family, size, style and weight." },
          { vi: "Định dạng màu chữ và dòng văn bản: chiều cao dòng, thụt lề, căn lề, gạch chân.", en: "Style text colour and lines: line height, indent, alignment, underline." },
          { vi: "Hiểu tính kế thừa, thứ tự áp dụng mẫu, kí hiệu * và !important.", en: "Understand inheritance, the order of rules, * and !important." },
          { vi: "Trình bày một trang văn bản theo yêu cầu.", en: "Style a text page to a brief." }
        ] }
      ],
      giang: [["By the end, your page will look like a real article.", "Cuối bài, trang của em sẽ trông như một bài báo thật."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Trình bày văn bản trên web dễ đọc: phông, cỡ, khoảng cách dòng hợp lí.", en: "Make web text easy to read: sensible fonts, sizes and line spacing." }],
            [{ vi: "AI", en: "AI" }, "12.C2.1", { vi: "Nhờ AI gợi ý cặp phông chữ cho tiêu đề và đoạn văn, rồi tự thử trên trang.", en: "Ask AI to suggest a heading and body font pair, then try it on your page." }]
          ] } }
      ],
      giang: [["AI can suggest fonts, but you decide what is readable.", "AI có thể gợi ý phông, nhưng em quyết định thế nào là dễ đọc."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["font family", "/fɒnt ˈfæməli/", "họ phông chữ"],
            ["serif", "/ˈserɪf/", "chân chữ (phông có chân)"],
            ["weight", "/weɪt/", "độ đậm"],
            ["italic", "/ɪˈtælɪk/", "chữ nghiêng"],
            ["indent", "/ɪnˈdent/", "thụt lề"],
            ["align", "/əˈlaɪn/", "căn lề"],
            ["inherit", "/ɪnˈherɪt/", "kế thừa"],
            ["priority", "/praɪˈɒrəti/", "mức ưu tiên"]
          ] } }
      ],
      tu: [["inherit", "/ɪnˈherɪt/", "kế thừa"], ["indent", "/ɪnˈdent/", "thụt lề"]],
      giang: [["Sans means without: sans-serif is a font without serifs.", "Sans nghĩa là không có: sans-serif là phông không chân."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Một trang báo điện tử được trình bày thế nào?", en: "How is an online news page laid out?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Quan sát một trang báo điện tử: tiêu đề và đoạn văn khác nhau ở những điểm nào về phông chữ, cỡ chữ, màu chữ, căn lề? CSS cần những thuộc tính nào để làm được như vậy?", en: "Look at an online news page: how are the headline and the paragraphs different in font, size, colour and alignment? Which CSS properties would we need?" } },
          { p: { vi: "Tiêu đề thường to, đậm, phông không chân, màu nổi; đoạn văn cỡ vừa, thụt đầu dòng, căn đều hai bên, dòng thoáng.", en: "Headlines are usually large, bold, sans-serif and coloured; paragraphs are medium size, indented, justified and well spaced." } }],
          [{ hoi: { cau: { vi: "Thuộc tính nào làm chữ nghiêng?", en: "Which property makes text italic?" }, chon: [{ vi: "font-weight", en: "font-weight" }, { vi: "font-style", en: "font-style" }, { vi: "text-align", en: "text-align" }], dung: 1, giai: { vi: "font-style: italic; làm chữ nghiêng; font-weight làm chữ đậm.", en: "font-style: italic; makes text italic; font-weight makes it bold." } } }]
        ] }
      ],
      giang: [["Three groups: fonts, colour and lines of text.", "Ba nhóm: phông chữ, màu chữ và dòng văn bản."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["font-family", "họ phông chữ"],
          ["font-size", "cỡ chữ"],
          ["font-weight", "độ đậm"],
          ["text-indent", "thụt lề dòng đầu"],
          ["text-align", "căn lề"],
          ["line-height", "chiều cao dòng"]
        ] } }
      ],
      giang: [["Match each property with its meaning.", "Ghép mỗi thuộc tính với nghĩa của nó."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1a. Họ phông chữ", en: "Period 1 · 1a. Font families" },
      tieu: { vi: "font-family: chọn phông chữ", en: "font-family: choosing a font" },
      khoi: [
        { cot: [
          [{ p: { vi: "Liệt kê một hoặc nhiều tên phông, cách nhau dấu phẩy. Trình duyệt dùng phông đầu tiên mà máy có; tên phông có dấu cách đặt trong nháy; cuối danh sách ghi một **họ phông chung** để dự phòng.", en: "List one or more fonts separated by commas. The browser uses the first one the computer has; put names with spaces in quotes; end with a **generic family** as a back-up." } },
          { ma: "h1 {font-family: Times, \"Times New Roman\", Tahoma, serif;}" },
          { ds: [
            { vi: "**serif:** có chân (Times New Roman).", en: "**serif:** with small feet (Times New Roman)." },
            { vi: "**sans-serif:** không chân (Arial, Tahoma).", en: "**sans-serif:** without feet (Arial, Tahoma)." },
            { vi: "**monospace:** mọi chữ rộng bằng nhau (Courier, Consolas).", en: "**monospace:** every letter the same width (Courier, Consolas)." },
            { vi: "**cursive:** kiểu viết tay; **fantasy:** trang trí.", en: "**cursive:** handwriting style; **fantasy:** decorative." }
          ] }],
          [{ hinh: "tin12-bai14/tin12-h14-1.svg", alt: "Năm họ phông chữ chung của CSS", chu: { vi: "Hình 14.1. Năm họ phông chữ chung của CSS", en: "Figure 14.1. The five generic font families of CSS" } }]
        ] }
      ],
      giang: [["If the computer has no Times, the browser tries the next font.", "Máy không có Times thì trình duyệt thử phông tiếp theo."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1a. Cỡ chữ, kiểu chữ, độ đậm", en: "Period 1 · 1a. Size, style and weight" },
      tieu: { vi: "font-size, font-style, font-weight", en: "font-size, font-style, font-weight" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Đơn vị", en: "Unit" }, { vi: "Ý nghĩa", en: "Meaning" }, { vi: "Ví dụ", en: "Example" }],
            hang: [
              ["px", { vi: "Điểm ảnh, 1px = 1/96in", en: "Pixel, 1px = 1/96in" }, "font-size: 20px;"],
              ["pt", { vi: "1pt = 1/72in (như Word)", en: "1pt = 1/72in (as in Word)" }, "font-size: 12pt;"],
              ["em", { vi: "So với cỡ chữ phần tử cha", en: "Relative to the parent size" }, "font-size: 1.5em;"],
              ["%", { vi: "Phần trăm cỡ chữ phần tử cha", en: "Percent of the parent size" }, "font-size: 200%;"],
              [{ vi: "Từ khoá", en: "Keywords" }, "small, medium, large…", "font-size: large;"]
            ] } },
          { p: { vi: "Cỡ mặc định thường là 16px: 1.5em = 24px, 200% = 32px.", en: "The default size is usually 16px: 1.5em = 24px, 200% = 32px." } }],
          [{ ds: [
            { vi: "**font-style:** normal, italic (nghiêng), oblique (xiên).", en: "**font-style:** normal, italic, oblique." },
            { vi: "**font-weight:** normal, bold hoặc 100…900 (normal = 400, bold = 700).", en: "**font-weight:** normal, bold or 100…900 (normal = 400, bold = 700)." }
          ] },
          { ma: "p {font-size: 1.5em;}\nem {font-style: italic;}\nstrong {font-weight: normal;}  /* hết đậm */\nh3 {font-weight: 900;}" }]
        ] }
      ],
      giang: [["em and percent depend on the parent element.", "em và phần trăm phụ thuộc phần tử cha."]],
      hoiGV: [["Parent text is 20px. What is 1.5em?", "Chữ của phần tử cha 20px. 1.5em là bao nhiêu?", "1.5 × 20 = 30px; 200% sẽ là 40px."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1b, c. Màu chữ và dòng văn bản", en: "Period 1 · 1b, c. Text colour and lines" },
      tieu: { vi: "color và các thuộc tính dòng văn bản", en: "color and the line properties" },
      khoi: [
        { cot: [
          [{ ma: "h1 {color: lime;}\nh1 {color: #00ff00;}\nh1 {color: rgb(0, 255, 0);}\nh1 {color: hsl(120, 100%, 50%);}" },
          { p: { vi: "Bốn cách cho cùng màu xanh lá (học kĩ ở Bài 15).", en: "Four ways to write the same green (more in Lesson 15)." } },
          { bang: {
            dau: [{ vi: "Thuộc tính", en: "Property" }, { vi: "Ý nghĩa", en: "Meaning" }, { vi: "Giá trị", en: "Values" }],
            hang: [
              ["line-height", { vi: "Chiều cao dòng", en: "Line height" }, "1.5, 2, 24px, 200%"],
              ["text-indent", { vi: "Thụt lề dòng đầu", en: "First-line indent" }, "10px, 2em, 5%"],
              ["text-align", { vi: "Căn lề", en: "Alignment" }, "left, right, center, justify"],
              ["text-decoration", { vi: "Đường kẻ chữ", en: "Lines on text" }, "underline, overline, line-through, none"]
            ] } }],
          [{ hinh: "tin12-bai14/tin12-h14-2.svg", alt: "Các thuộc tính định dạng dòng văn bản", chu: { vi: "Hình 14.2. Các thuộc tính định dạng dòng văn bản", en: "Figure 14.2. The line properties" } },
          { ma: "p {line-height: 2; text-indent: 2em;}\na {text-decoration: none;}  /* bỏ gạch chân */" }]
        ] }
      ],
      giang: [["With 16px text, line-height: 2 gives lines 32px high.", "Chữ 16px thì line-height: 2 cho dòng cao 32px."]],
      hoiGV: [["Explain h1 {color: red; text-align: center;} and p {text-align: justify;}.", "Giải thích h1 {color: red; text-align: center;} và p {text-align: justify;}.", "Mọi h1 chữ đỏ, căn giữa; mọi đoạn văn căn đều hai bên."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Đổi cỡ chữ CSS ra px (Python)", en: "Converting CSS font sizes to px (Python)" },
      khoi: [
        { p: { vi: "Gõ cỡ chữ của phần tử cha (px) và một giá trị font-size. Chương trình đổi ra px, pt và báo lỗi thường gặp: có dấu cách, dấu phẩy thập phân, thiếu đơn vị.", en: "Type the parent size (px) and a font-size value. The program converts it to px and pt and reports common errors: a space, a decimal comma, a missing unit." } },
        { py: "# Convert a CSS font-size to pixels (parent font size given)\nline = input(\"Parent size (px), font-size value: \")\nparts = line.split(\",\", 1)\nparent = float(parts[0])\nv = parts[1].strip().lower()\nunits = {\"px\": 1, \"pt\": 96 / 72, \"in\": 96, \"cm\": 96 / 2.54, \"mm\": 96 / 25.4}\nwords = {\"xx-small\": 9, \"x-small\": 10, \"small\": 13, \"medium\": 16,\n         \"large\": 18, \"x-large\": 24, \"xx-large\": 32}\npx = None\nif \" \" in v:\n    print(\"Error: no space between number and unit (write 16px, not 16 px).\")\nelif \",\" in v:\n    print(\"Error: CSS uses a decimal point (write 1.5em, not 1,5em).\")\nelif v in words:\n    px = words[v]\n    print(\"Keyword\", v, \"is about\", px, \"px.\")\nelif v.endswith(\"em\"):\n    px = float(v[:-2]) * parent\n    print(v, \"=\", v[:-2], \"x\", parent, \"px (parent size)\")\nelif v.endswith(\"%\"):\n    px = float(v[:-1]) / 100 * parent\n    print(v, \"=\", v[:-1], \"/ 100 x\", parent, \"px (parent size)\")\nelif v[-2:] in units:\n    px = float(v[:-2]) * units[v[-2:]]\n    print(v, \"is an absolute unit.\")\nelse:\n    print(\"Error: missing or unknown unit, so the browser ignores it.\")\nif px is not None:\n    print(\"Font size:\", round(px, 1), \"px\")\n    print(\"Same size in pt:\", round(px * 72 / 96, 1), \"pt\")", vao: "16, 1.5em" },
        { p: { vi: "Thử: `20, 200%`; `16, 12pt`; `16, 16 px`; `16, 1,5em`; `16, large`.", en: "Try: `20, 200%`; `16, 12pt`; `16, 16 px`; `16, 1,5em`; `16, large`." } }
      ],
      giang: [["12pt and 16px are the same size on screen.", "12pt và 16px có cùng kích thước trên màn hình."]],
      lenh: [["Predict the result before you run it.", "Dự đoán kết quả trước khi chạy."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "font-weight: bold; làm chữ nghiêng.", en: "font-weight: bold; makes text italic.", dung: false, giai: { vi: "bold làm chữ đậm; nghiêng là font-style: italic.", en: "bold makes text bold; italic is font-style: italic." } },
          { vi: "text-decoration: none; bỏ gạch chân của liên kết.", en: "text-decoration: none; removes the underline from links.", dung: true },
          { vi: "Viết font-size: 1,5em; là đúng.", en: "font-size: 1,5em; is correct.", dung: false, giai: { vi: "CSS dùng dấu chấm thập phân: 1.5em.", en: "CSS uses a decimal point: 1.5em." } },
          { vi: "line-height: 1.5; viết số không đơn vị là hợp lệ.", en: "line-height: 1.5; without a unit is valid.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2a, b. Kế thừa và thứ tự áp dụng", en: "Period 2 · 2a, b. Inheritance and order" },
      tieu: { vi: "Tính kế thừa, mẫu viết sau cùng", en: "Inheritance and the last rule" },
      khoi: [
        { cot: [
          [{ p: { vi: "Các phần tử lồng nhau tạo thành cây: html chứa body, body chứa h1, p; p chứa strong, em… Mẫu áp dụng cho một phần tử thì tự áp dụng cho con, cháu của nó, **trừ khi** con, cháu có mẫu riêng.", en: "Nested elements form a tree: html holds body, body holds h1 and p, p holds strong and em… A rule for an element also applies to its children, **unless** they have their own rule." } },
          { ma: "body {font-family: Arial, sans-serif; color: navy;}\np {color: black;}" },
          { p: { vi: "Mọi chữ dùng Arial; h1 màu navy (kế thừa); p và strong trong p màu đen.", en: "All text is Arial; h1 is navy (inherited); p and the strong inside it are black." } }],
          [{ p: { vi: "Chữ, màu, dòng văn bản được kế thừa; border, margin, padding, width **không** kế thừa.", en: "Font, colour and line properties are inherited; border, margin, padding and width are **not**." } },
          { p: { vi: "Nhiều mẫu cùng bộ chọn đặt cùng một thuộc tính: **mẫu viết sau cùng** được áp dụng.", en: "Several rules with the same selector set one property: **the last rule** applies." } },
          { ma: "h1 {color: red;}\nh1 {color: green;}   /* h1 màu xanh lá */" }]
        ] }
      ],
      giang: [["Children inherit the text style of their parent.", "Phần tử con kế thừa định dạng chữ của cha."]],
      hoiGV: [["Only body {font-family: serif;} exists. Is all text serif?", "Chỉ có mẫu body {font-family: serif;}. Mọi chữ đều có chân?", "Đúng, mọi phần tử trong body kế thừa; ngoại lệ code, pre và ô nhập của biểu mẫu do trình duyệt quy định."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "h1 có màu gì? (Python)", en: "Which colour does h1 get? (Python)" },
      khoi: [
        { p: { vi: "Gõ các mẫu theo dạng `bộ chọn: màu`, cách nhau dấu |. Chương trình xét lần lượt: mẫu h1 có !important, mẫu h1 viết sau cùng, mẫu *, rồi màu kế thừa từ body.", en: "Type rules as `selector: colour`, separated by |. The program checks in order: an h1 rule with !important, the last h1 rule, the * rule, then the colour inherited from body." } },
        { py: "# Which colour does <h1> get? Inheritance, order, * and !important\nline = input(\"Rules (selector: colour), separated by | : \")\ndirect, star, body = [], None, None\nfor n, part in enumerate(line.split(\"|\"), 1):\n    sel, val = part.split(\":\", 1)\n    sel, val = sel.strip(), val.strip()\n    imp = val.endswith(\"!important\")\n    val = val.replace(\"!important\", \"\").strip()\n    print(\"Rule\", n, \":\", sel, \"->\", val, \"(!important)\" if imp else \"\")\n    if sel == \"h1\":\n        direct.append((imp, n, val))\n    elif sel == \"*\":\n        star = (n, val)\n    elif sel == \"body\":\n        body = (n, val)\nif direct:\n    imps = [r for r in direct if r[0]]\n    if imps:\n        win = imps[-1]\n        why = \"it has !important\"\n    else:\n        win = direct[-1]\n        why = \"it is the last h1 rule\"\n    print(\"h1 colour:\", win[2], \"- rule\", win[1], \"wins because\", why + \".\")\nelif star:\n    print(\"h1 colour:\", star[1], \"- no h1 rule, so the * rule\", star[0], \"applies.\")\nelif body:\n    print(\"h1 colour:\", body[1], \"- inherited from body (rule\", str(body[0]) + \").\")\nelse:\n    print(\"h1 colour: black - the browser default.\")", vao: "* : gray | body: blue | h1: red | h1: green !important | h1: navy" },
        { p: { vi: "Thử bỏ dần các mẫu h1, rồi bỏ mẫu *.", en: "Try removing the h1 rules one by one, then the * rule." } }
      ],
      giang: [["A * rule targets h1 directly, so it beats the colour inherited from body.", "Mẫu * nhắm thẳng vào h1, nên mạnh hơn màu kế thừa từ body."]],
      lenh: [["Predict the colour first, then run.", "Dự đoán màu trước rồi mới chạy."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2c. Kí hiệu * và !important", en: "Period 2 · 2c. * and !important" },
      tieu: { vi: "Mức ưu tiên thấp nhất và cao nhất", en: "The lowest and the highest priority" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Bộ chọn sao** (dấu *) áp dụng cho mọi phần tử, ưu tiên thấp nhất: mẫu riêng (h1, p…) luôn thắng *.", en: "**The star selector** (*) applies to every element with the lowest priority: a rule for h1, p… always beats *." },
            { vi: "**!important** viết sau giá trị, trước dấu ; cho khai báo mức ưu tiên cao nhất, không phụ thuộc thứ tự.", en: "**!important** after the value, before the ;, gives top priority whatever the order." }
          ] },
          { ma: "* {color: gray;}\nbody {font-family: sans-serif;}\nh1 {text-align: left;}\nh1 {text-align: center !important;}\nh1 {text-align: right;}\np {color: black;}" }],
          [{ p: { vi: "Kết quả: h1 căn giữa (có !important); p màu đen (mẫu p thắng *); h1 màu xám (từ *); mọi chữ phông không chân (kế thừa body).", en: "Result: h1 is centred (!important); p is black (p beats *); h1 is gray (from *); all text is sans-serif (inherited from body)." } },
          { hoi: { cau: { vi: "Muốn h1 căn phải thì sửa thế nào?", en: "How do you make h1 right-aligned?" }, chon: [{ vi: "Thêm một mẫu h1 căn trái", en: "Add another left rule" }, { vi: "Bỏ !important ở mẫu căn giữa", en: "Remove !important from the centre rule" }, { vi: "Đổi * thành h1", en: "Change * to h1" }], dung: 1, giai: { vi: "Bỏ !important thì mẫu căn phải viết sau cùng thắng; hoặc viết h1 {text-align: right !important;} ở sau.", en: "Without !important the later right rule wins; or write h1 {text-align: right !important;} after it." } } }]
        ] }
      ],
      giang: [["Use !important rarely: it makes CSS hard to change.", "Hạn chế dùng !important: nó làm CSS khó sửa."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 3. Thực hành", en: "Period 2 · 3. Practice on the computer" },
      tieu: { vi: "Trang Lịch sử CSS: Nhiệm vụ 1 và 2", en: "The History of CSS page: Tasks 1 and 2" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Nhiệm vụ 1.** Văn bản phông có chân; tiêu đề căn trái, 16px, đỏ, không chân; đoạn văn thụt 2em, căn trái. Lưu lich-su-css.html (UTF-8), mở bằng trình duyệt, sửa xong nhấn F5.", en: "**Task 1.** Serif body text; headings left-aligned, 16px, red, sans-serif; paragraphs indented 2em, left-aligned. Save lich-su-css.html (UTF-8), open it in a browser, press F5 after each change." } },
          { p: { vi: "**Nhiệm vụ 2.** Tiêu đề căn giữa, xanh dương; đoạn văn căn đều hai bên; chữ đậm, nghiêng có cỡ bằng đoạn văn:", en: "**Task 2.** Headings centred and blue; paragraphs justified; bold and italic words the same size as their paragraph:" } },
          { ma: "body {font-family: \"Times New Roman\", serif;}\nh1, h2 {\n  font-family: Arial, sans-serif;\n  font-size: 16px;\n  color: blue;\n  text-align: center;\n}\np {text-align: justify; text-indent: 2em;}\nstrong, em {font-size: 100%;}" }],
          [{ hinh: "tin12-bai14/tin12-h14-3.svg", alt: "Kết quả Nhiệm vụ 2", chu: { vi: "Hình 14.3. Kết quả Nhiệm vụ 2 (mô phỏng)", en: "Figure 14.3. The result of Task 2 (simulated)" } }]
        ] }
      ],
      giang: [["font-size: 100% means the same size as the parent paragraph.", "font-size: 100% là bằng cỡ chữ của đoạn văn chứa nó."]],
      lenh: [["Do Task 1, then change it for Task 2.", "Làm Nhiệm vụ 1, rồi sửa cho Nhiệm vụ 2."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Lỗi thường gặp – Luyện tập", en: "Period 2 · Common mistakes and practice" },
      tieu: { vi: "Lỗi thường gặp và luyện tập", en: "Common mistakes and practice" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "16 px (có dấu cách) hoặc font-size: 16; (thiếu đơn vị): bị bỏ qua.", en: "16 px (with a space) or font-size: 16; (no unit): ignored." },
            { vi: "1,5em: phải viết 1.5em.", en: "1,5em: write 1.5em." },
            { vi: "Tên phông có dấu cách không đặt trong nháy; quên họ phông dự phòng.", en: "Font names with spaces not in quotes; no back-up family." },
            { vi: "! important sai chỗ: viết text-align: center !important;.", en: "!important in the wrong place: write text-align: center !important;." },
            { vi: "Nhầm text-align: justify với text-indent.", en: "Mixing up text-align: justify and text-indent." }
          ] }],
          [{ p: { vi: "**Luyện tập.** Viết mẫu cho đoạn văn: Arial, 18px, xanh dương, nghiêng, dòng gấp rưỡi, thụt 30px, căn đều.", en: "**Practice.** Write a rule for a paragraph: Arial, 18px, blue, italic, 1.5 line height, 30px indent, justified." } },
          { ma: "p {\n  font-family: Arial, sans-serif;\n  font-size: 18px;\n  color: blue;\n  font-style: italic;\n  line-height: 1.5;\n  text-indent: 30px;\n  text-align: justify;\n}" }]
        ] }
      ],
      giang: [["Only line-height may be written without a unit.", "Chỉ line-height được viết số không đơn vị."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Courier thuộc họ phông chung nào?", en: "Which generic family is Courier?" }, chon: [{ vi: "serif", en: "serif" }, { vi: "monospace", en: "monospace" }, { vi: "cursive", en: "cursive" }], dung: 1, dap: { vi: "monospace: mọi chữ rộng bằng nhau.", en: "monospace: every letter the same width." } },
          { cau: { vi: "font-weight: bold ứng với số nào?", en: "Which number is font-weight: bold?" }, dap: { vi: "700 (normal là 400).", en: "700 (normal is 400)." } },
          { cau: { vi: "Chữ cha 16px, 200% bằng bao nhiêu px?", en: "Parent is 16px. How many px is 200%?" }, dap: { vi: "32px.", en: "32px." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Thuộc tính nào thụt lề dòng đầu?", en: "Which property indents the first line?" }, dap: { vi: "text-indent.", en: "text-indent." } },
          { cau: { vi: "Hai mẫu h1 cùng đặt color, mẫu nào thắng?", en: "Two h1 rules set color. Which wins?" }, dap: { vi: "Mẫu viết sau cùng (trừ khi có !important).", en: "The last one (unless one has !important)." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "FONT", hang: [
          { dap: "SERIF", vt: 4, goiY: { vi: "Họ phông chữ có chân.", en: "The font family with small feet." } },
          { dap: "BOLD", vt: 1, goiY: { vi: "Giá trị font-weight làm chữ đậm.", en: "The font-weight value for heavy text." } },
          { dap: "INHERIT", vt: 1, goiY: { vi: "Phần tử con nhận định dạng của cha: con … từ cha.", en: "Children … the text style of their parent." } },
          { dap: "ITALIC", vt: 1, goiY: { vi: "Giá trị font-style làm chữ nghiêng.", en: "The font-style value for slanted text." } }
        ], loiKet: { vi: "FONT – phông chữ, nhóm thuộc tính chính của bài.", en: "FONT – the main group of properties in this lesson." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Phông: font-family, font-size, font-style, font-weight. Màu: color. Dòng: line-height, text-indent, text-align, text-decoration.", en: "Fonts: font-family, font-size, font-style, font-weight. Colour: color. Lines: line-height, text-indent, text-align, text-decoration." },
          { vi: "Con, cháu kế thừa định dạng chữ của cha, trừ khi có mẫu riêng.", en: "Children inherit text styles unless they have their own rule." },
          { vi: "Cùng bộ chọn: mẫu sau cùng thắng; * thấp nhất, !important cao nhất.", en: "Same selector: the last rule wins; * is lowest, !important is highest." }
        ] },
        { so: [
          { vi: "Vận dụng: tạo kieu1.css và kieu2.css khác nhau về phông, cỡ, màu; đổi qua lại bằng thẻ link.", en: "Application: make kieu1.css and kieu2.css with different fonts, sizes and colours; switch them in the link tag." },
          { vi: "Tìm hiểu font-variant, letter-spacing, word-spacing, text-shadow.", en: "Look up font-variant, letter-spacing, word-spacing and text-shadow." },
          { vi: "Chuẩn bị Bài 15. Tạo màu cho chữ và nền.", en: "Prepare for Lesson 15. Colouring text and backgrounds." }
        ] }
      ],
      giang: [["Same content, two style sheets, two different looks.", "Cùng nội dung, hai tệp CSS, hai vẻ ngoài khác nhau."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 15. Tạo màu cho chữ và nền.", en: "See you in Lesson 15. Colouring text and backgrounds." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Why are headlines bigger and bolder than the text?", "Vì sao tiêu đề to, đậm hơn nội dung?", "So readers see the main points first (để người đọc thấy ý chính trước)."]]}, "7": {"g": [["List several fonts; the browser uses the first one it has.", "Liệt kê nhiều phông; trình duyệt dùng phông đầu tiên có sẵn."]], "t": [["serif", "/ˈserɪf/", "phông có chân"], ["sans-serif", "/ˌsæn ˈserɪf/", "phông không chân"]]}, "8": {"t": [["font weight", "/fɒnt weɪt/", "độ đậm"], ["em", "/em/", "đơn vị em (theo cỡ phông cha)"]], "q": [["If the parent is 16px, how big is 2em?", "Nếu phần tử cha 16px thì 2em bằng bao nhiêu?", "32px"]]}, "9": {"g": [["Colours can be names, hex codes or rgb values.", "Màu có thể viết bằng tên, mã hex hoặc giá trị rgb."]], "t": [["hex code", "/heks kəʊd/", "mã màu hệ 16"], ["line height", "/laɪn haɪt/", "chiều cao dòng"]]}, "10": {"m": "Cho HS nhập 1.5em, 150%, 24px để so sánh kết quả."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["Child elements inherit many styles from their parent.", "Phần tử con thừa kế nhiều kiểu từ phần tử cha."], ["If two rules conflict, the later one wins.", "Nếu hai quy tắc mâu thuẫn, quy tắc sau thắng."]], "t": [["inheritance", "/ɪnˈherɪtəns/", "thừa kế"], ["priority", "/praɪˈɒrəti/", "độ ưu tiên"]]}, "13": {"q": [["Two rules give h1 red then blue. Which colour wins?", "Hai quy tắc cho h1 đỏ rồi xanh. Màu nào thắng?", "Blue, the later rule (quy tắc sau)."]]}, "14": {"g": [["Inline style has the highest priority; the star selector has the lowest.", "Kiểu nội tuyến ưu tiên cao nhất; bộ chọn * thấp nhất."]]}, "15": {"l": [["Do Task 1, then show your partner before Task 2.", "Làm Nhiệm vụ 1, cho bạn xem rồi làm Nhiệm vụ 2."]]}, "16": {"q": [["Why does font-size: 16; not work?", "Vì sao font-size: 16; không có tác dụng?", "It needs a unit, 16px (thiếu đơn vị)."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["Which property makes text bold?", "Thuộc tính nào làm chữ đậm?", "font-weight"]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
